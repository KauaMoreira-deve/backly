import { IsInt, IsNumber, IsOptional, IsString, Length, MaxLength, Min } from 'class-validator'

export class CriarServicoDto {

    @IsString()
    @Length(3, 80, { message: 'Informe um nome de 3 a 100 caracteres' })
    nome_servico!: string;

    @IsOptional()
    @IsString()
    @MaxLength(300)
    descricao_servico?: string;

    @IsInt({ message: 'A duração deve ser um número inteiro de minutos.' })
    @Min(1, { message: 'A duração deve ter pelo menos 1 minuto' })
    duracao_servico!: number;

    @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Informe um preço valido, deve ter no maximo duas casa decimais.' })
    @Min(0, { message: 'O preço não pode ser negativo!.' })
    preco_servico!: number;

    @IsOptional()
    @IsInt({ message: 'O retorno deve ser um número inteiro de dias.' })
    @Min(1, { message: 'O retorno deve ser de pelo menos 1 dia.' })
    retorno_servico?: number;

}