import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';

// @Global: qualquer módulo da API pode usar o DatabaseService sem importar este módulo
@Global()
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}