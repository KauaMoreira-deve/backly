import { Body, Controller, Get, Post, Param, ParseUUIDPipe, Delete, HttpCode, Patch } from '@nestjs/common'
import { ServicoService } from './servico.service'
import { CriarServicoDto } from './dto/CriarServico.dto';
import { AtualizarServicoDto } from './dto/atualizar-servico.dto';

@Controller('servico')
export class ServicoController 
{
    constructor(private readonly ServicoService: ServicoService) {}

    @Get()
    listar()
    {
        return this.ServicoService.listar();
    }

    @Post()
    criar(@Body() dados: CriarServicoDto){
        return this.ServicoService.criar(dados);

    }

    @Get(':id')
    buscar(@Param('id', ParseUUIDPipe) id: string){
        return this.ServicoService.buscar(id);
    }

    @Delete(':id')
    @HttpCode(204)
    remover(@Param('id', ParseUUIDPipe) id: string){
        return this.ServicoService.remover(id);
    }

    @Patch(':id')
    atualizar(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dados: AtualizarServicoDto
    ){
        return this.ServicoService.atualizar(id, dados);
    }

}
