import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool, QueryResultRow } from 'pg';

/**
 * Único lugar que fala com o PostgreSQL.
 * Os outros services pedem ele no constructor e chamam query().
 */
@Injectable()
export class DatabaseService implements OnModuleDestroy {
  // Pool = um grupo de conexões abertas, reaproveitadas a cada consulta
  private readonly pool: Pool;

  constructor(config: ConfigService) {
    this.pool = new Pool({
      connectionString: config.getOrThrow<string>('DATABASE_URL'),
    });
  }

  /** Roda um SQL e devolve as linhas encontradas. */
  async query<T extends QueryResultRow>(sql: string, valores: unknown[] = []): Promise<T[]> {
    const resultado = await this.pool.query<T>(sql, valores);
    return resultado.rows;
  }

  /** Fecha as conexões quando a API desliga. */
  async onModuleDestroy() {
    await this.pool.end();
  }
}