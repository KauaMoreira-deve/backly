import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "src/databases/database.service";
import { CriarServicoDto } from "./dto/CriarServico.dto";
import { ConfigService } from "@nestjs/config";
import { AtualizarServicoDto } from "./dto/atualizar-servico.dto";

@Injectable()
export class ServicoService {
    constructor(
        private readonly db: DatabaseService,
        private readonly config: ConfigService,
    ) { }

    listar() {
        return this.db.query(`
            SELECT
            id_servico,
            id_empresa,
            nome_servico,
            descricao_servico,
            duracao_servico,
            preco_servico,
            retorno_servico,
            ativo_servico,
            criado_em_servico,
            atualizado_em_servico
            FROM servico
            ORDER BY nome_servico
            `);
    }

    async criar(dados: CriarServicoDto) {
        const idEmpresa = this.config.getOrThrow<string>('EMPRESA_TESTE');

        const linhas = await this.db.query(
            `INSERT INTO servico (id_empresa, nome_servico, descricao_servico, duracao_servico, preco_servico, retorno_servico) 
                VALUES ($1, $2, $3, $4, $5, $6)
                 RETURNING id_servico, nome_servico, descricao_servico, duracao_servico, preco_servico, retorno_servico, ativo_servico, criado_em_servico`,

            [
                idEmpresa,
                dados.nome_servico,
                dados.descricao_servico ?? null,
                dados.duracao_servico,
                dados.preco_servico,
                dados.retorno_servico ?? null,
            ],


        );

        return linhas[0];

    }

    async buscar(id: string) {

        const linhas = await this.db.query(`
            SELECT id_servico, nome_servico, descricao_servico, duracao_servico, preco_servico, retorno_servico,
            ativo_servico, criado_em_servico FROM servico WHERE id_servico = $1
            `, [id],
        );

        if (linhas.length === 0) {
            throw new NotFoundException('Serviço não encontrado');
        }

        return linhas[0]

    }

    async remover(id: string) {

        try {
            const linhas = await this.db.query(`
            DELETE FROM servico WHERE id_servico = $1 RETURNING id_servico`, [id],);

            if (linhas.length === 0) {
                throw new NotFoundException('Serviço não encontrado')
            }
        } catch (erro) {
            if ((erro as { code?: string }).code === '23505') {
                throw new ConflictException('Esse serviço não pode ser deletado pois existe agendamento com esse serviço')
            }

            throw erro;
        }

    }

    async atualizar(id: string, dados: AtualizarServicoDto) {
        const campos = Object.entries(dados).filter(([, valor]) => valor !== undefined);

        if (campos.length === 0) {
            throw new BadRequestException('Envie pelo menos um campo para atualizar')
        }

        const sets = campos.map(([coluna], indice) => `${coluna} = $${indice + 1}`);

        const valores = campos.map(([, valor]) => valor);

        try {
            const linhas = await this.db.query(`
                UPDATE servico SET ${sets.join(', ')},
                atualizado_em_servico = now() WHERE id_servico = $${valores.length + 1}
                RETURNING id_servico, nome_servico, descricao_servico, duracao_servico, 
                preco_servico, retorno_servico, ativo_servico, criado_em_servico`, [...valores, id],);

            if(linhas.length === 0 ){
                throw new NotFoundException('Serviço não encontrado')
            }              

            return linhas[0]
        } catch (erro) {
            if((erro as { code?: string}).code === '23505'){
                throw new ConflictException('Já existe um serviço com essas atualizações')
            }

            throw erro;

        }
    }
}