import { Controller, Get, Query } from '@nestjs/common';
import { AgendamentosService } from './agendamentos.service';
import { ListarAgendamentos } from './dto/listar-agendamentos.dto';


@Controller('agendamentos')
export class AgendamentosController 
{
    constructor(private readonly AgendamentosService: AgendamentosService) {}

    @Get()
    listar(@Query() filtro: ListarAgendamentos)
    {
        return this.AgendamentosService.listarPorDia(filtro.data)
    }
}
