import { IsISO8601, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CriarAgendamentoDto
{
    @IsUUID('4', { message: 'Escolha um cliente.'})
    id_cliente!: string;

    @IsUUID('4', {message: 'Escolha um profissonal'})
    id_profissional!: string;

    @IsUUID('4', {message: 'Escolha um serviço'})
    id_servico!: string;

    @IsISO8601({ strict: true}, { message: 'Informe a data e o horario do agendamento.'})
    inicio_agendamento!: string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    observacao_agendamento?: string;


}