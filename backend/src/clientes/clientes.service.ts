import { Injectable, ConflictException, NotFoundException, BadRequestException } from "@nestjs/common";
import { DatabaseService } from "src/databases/database.service";
import { CriarClienteDto } from "./dto/criarCliente.dto";
import { ConfigService } from "@nestjs/config";
import { AtualizarClienteDto } from "./dto/atualizar-cliente.dto";

@Injectable()
export class ClientesService {
    constructor(
        private readonly db: DatabaseService,
        private readonly config: ConfigService,
    ) { }


    listar() {
        return this.db.query(`
            SELECT
            id_cliente,
            nome_cliente,
            telefone_cliente,
            email_cliente,
            status_cliente,
            ultima_visita_cliente
            FROM cliente
            ORDER BY nome_cliente
            `);
    }

    async criar(dados: CriarClienteDto) {
        const idEmpresa = this.config.getOrThrow<string>('EMPRESA_TESTE');

        try {
            const linhas = await this.db.query(
                `INSERT INTO cliente (id_empresa, nome_cliente, telefone_cliente, email_cliente, observacao_cliente)
                 VALUES ($1, $2, $3, $4, $5)
                 RETURNING id_cliente, nome_cliente, telefone_cliente, email_cliente, status_cliente`,
                [
                    idEmpresa,
                    dados.nome_cliente,
                    dados.telefone_cliente,
                    dados.email_cliente ?? null,
                    dados.observacao_cliente ?? null,
                ],
            );

            return linhas[0];
        } catch (erro) {
            if ((erro as { code?: string }).code === '23505') {
                throw new ConflictException('Já existe um cliente com esse telefone');

            }

            throw erro;

        }

    }

    async buscar(id: string) {
        const linhas = await this.db.query(`
            SELECT id_cliente, nome_cliente, telefone_cliente, email_cliente,
            status_cliente, ultima_visita_cliente, criado_em_cliente
            FROM cliente
            WHERE id_cliente = $1`,
            [id],
        );

        if (linhas.length === 0) {
            throw new NotFoundException('Cliente não encontrado');
        }

        return linhas[0];
    }

    async remover(id: string) {
        try {
            const linhas = await this.db.query(`
                DELETE FROM cliente
                WHERE id_cliente = $1 RETURNING id_cliente`, [id],);

            if (linhas.length === 0) {
                throw new NotFoundException('Cliente não encontrado')
            }
        } catch (erro) {
            if ((erro as { code?: string }).code === '23503') {
                throw new ConflictException('Esse cliente tem agendamento e não pode ser apagado')
            }

            throw erro;
        }

    }

    async atualizar(id: string, dados: AtualizarClienteDto) {

        // pega só os campos que vieram no json
        const campos = Object.entries(dados).filter(([, valor]) => valor !== undefined)

        if (campos.length === 0) {
            throw new BadRequestException('Envie pelo menos um campo para atualizar.');
        }

        //2 Monta o trecho do SET
        const sets = campos.map(([coluna], indice) => `${coluna} = $${indice + 1}`);

        //3 Separa os valores do SET
        const valores = campos.map(([, valor]) => valor);

        try {
            const linhas = await this.db.query(`
                UPDATE cliente SET ${sets.join(', ')}, 
                atualizado_em_cliente = now() WHERE id_cliente = $${valores.length + 1} 
                RETURNING id_cliente, nome_cliente, telefone_cliente, email_cliente,
                status_cliente, ultima_visita_cliente, criado_em_cliente`, [...valores, id],);

            if (linhas.length === 0) {
                throw new NotFoundException('Cliente não encontrado.');
            }

            return linhas[0];
        } catch (erro) {

            if ((erro as { code?: string }).code === '23505') {
                throw new ConflictException('Já existe um cliente com esse telefone.')
            }

            throw erro;
        }




    }
}