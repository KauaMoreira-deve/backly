import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './databases/database.module';
import { ClientesModule } from './clientes/clientes.module';
import { ServicoModule } from './servico/servico.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // lê o .env
    DatabaseModule, ClientesModule, ServicoModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}