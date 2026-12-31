import { IsDateString, Matches } from "class-validator";

export class ListarAgendamentos
{
    @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Informe a data no formato AAAA-MM-DD.'})
    @IsDateString({ strict: true}, {message: 'Informe a data válida'})
    data!: string;
}