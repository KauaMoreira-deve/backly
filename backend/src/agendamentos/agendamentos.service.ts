import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from '../databases/database.service';
import { CriarAgendamentoDto } from './dto/criar-agendamento.dto';

@Injectable()
export class AgendamentosService {
    constructor(
        private readonly db: DatabaseService,
        private readonly config: ConfigService,
    ) { }

    /** Agenda de um dia, já com os nomes de cliente, profissional e serviço. */
    listarPorDia(data: string) {
        return this.db.query(
            `SELECT a.id_agendamento, a.inicio_agendamento, a.fim_agendamento,
                    a.status_agendamento, a.valor_agendamento,
                    c.id_cliente, c.nome_cliente, c.telefone_cliente,
                    p.id_profissional, p.nome_profissional,
                    s.id_servico, s.nome_servico
             FROM agendamento a
             JOIN cliente c      ON c.id_cliente = a.id_cliente
             JOIN profissional p ON p.id_profissional = a.id_profissional
             JOIN servico s      ON s.id_servico = a.id_servico
             WHERE (a.inicio_agendamento AT TIME ZONE 'America/Sao_Paulo')::date = $1
             ORDER BY a.inicio_agendamento`,
            [data],
        );
    }

    /** Marca um horário: calcula o fim, confere conflito e salva. */
    async criar(dados: CriarAgendamentoDto) {
        const idEmpresa = this.config.getOrThrow<string>('EMPRESA_TESTE');

        // 1. Busca o serviço para saber a duração e o preço
        const servicos = await this.db.query<{ duracao_servico: number; preco_servico: string }>(
            `SELECT duracao_servico, preco_servico
             FROM servico
             WHERE id_servico = $1 AND id_empresa = $2 AND ativo_servico = TRUE`,
            [dados.id_servico, idEmpresa],
        );

        if (servicos.length === 0) {
            throw new NotFoundException('Serviço não encontrado ou desativado.');
        }

        const servico = servicos[0];

        // 2. Calcula o fim: início + duração do serviço (em milissegundos)
        const inicio = new Date(dados.inicio_agendamento);
        const fim = new Date(inicio.getTime() + servico.duracao_servico * 60 * 1000);

        // 3. Confere se o profissional já tem um horário que se sobrepõe a esse
        const conflitos = await this.db.query(
            `SELECT id_agendamento
             FROM agendamento
             WHERE id_profissional = $1
               AND status_agendamento <> 'cancelado'
               AND inicio_agendamento < $3
               AND fim_agendamento > $2`,
            [dados.id_profissional, inicio, fim],
        );

        if (conflitos.length > 0) {
            throw new ConflictException('Esse profissional já tem um agendamento nesse horário.');
        }

        // 4. Escolha da unidade: por enquanto a empresa tem apenas uma
        const unidades = await this.db.query<{ id_unidade: string }>(
            `SELECT id_unidade FROM unidade
             WHERE id_empresa = $1 AND ativo_unidade = TRUE
             LIMIT 1`,
            [idEmpresa],
        );

        if (unidades.length === 0) {
            throw new NotFoundException('Nenhuma unidade cadastrada.');
        }

        // 5. Salva o agendamento
        try {
            const linhas = await this.db.query(
                `INSERT INTO agendamento (id_empresa, id_unidade, id_cliente, id_profissional, id_servico,
                                          inicio_agendamento, fim_agendamento, valor_agendamento,
                                          observacao_agendamento)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                 RETURNING id_agendamento, inicio_agendamento, fim_agendamento,
                           status_agendamento, valor_agendamento`,
                [
                    idEmpresa,
                    unidades[0].id_unidade,
                    dados.id_cliente,
                    dados.id_profissional,
                    dados.id_servico,
                    inicio,
                    fim,
                    servico.preco_servico,
                    dados.observacao_agendamento ?? null,
                ],
            );

            return linhas[0];
        } catch (erro) {
            // 23503 = o cliente ou o profissional informado não existe
            if ((erro as { code?: string }).code === '23503') {
                throw new NotFoundException('Cliente ou profissional não encontrado.');
            }

            throw erro;
        }
    }
}