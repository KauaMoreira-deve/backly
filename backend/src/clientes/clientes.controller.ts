import { Controller, Get, Post, Body, Param, ParseUUIDPipe, Delete, HttpCode, Patch } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CriarClienteDto } from './dto/criarCliente.dto';
import { AtualizarClienteDto } from './dto/atualizar-cliente.dto';


@Controller('clientes')
export class ClientesController {
    constructor(private readonly clientesService: ClientesService) { }

    @Get()
    listar() {
        return this.clientesService.listar();
    }

    @Post()
    criar(@Body() dados: CriarClienteDto) {
        return this.clientesService.criar(dados);
    }

    @Get(':id')
    buscar(@Param('id', ParseUUIDPipe) id: string) {
        return this.clientesService.buscar(id);
    }

    @Delete(':id')
    @HttpCode(204)
    remover(@Param('id', ParseUUIDPipe) id: string) {
        return this.clientesService.remover(id);
    }

    @Patch(':id')
    atualizar(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dados: AtualizarClienteDto
    ) {

        return this.clientesService.atualizar(id, dados);

    }

}