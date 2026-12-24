import { Injectable } from "@nestjs/common";
import { DatabaseService } from "src/databases/database.service";

@Injectable()
export class ServicoService
{
    constructor(private readonly db: DatabaseService) {}

    listar()
    {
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
}