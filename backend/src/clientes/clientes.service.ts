import { Injectable } from "@nestjs/common";
import { DatabaseService } from "src/databases/database.service";

@Injectable()
export class ClientesService 
{
    constructor(private readonly db: DatabaseService) {}

    listar() 
    {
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
}