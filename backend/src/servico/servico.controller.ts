import { Controller, Get } from '@nestjs/common'
import { ServicoService } from './servico.service'

@Controller('servico')
export class ServicoController 
{
    constructor(private readonly ServicoService: ServicoService) {}

    @Get()
    listar()
    {
        return this.ServicoService.listar();
    }
}
