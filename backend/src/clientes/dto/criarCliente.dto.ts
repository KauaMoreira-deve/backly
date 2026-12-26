import { IsEmail, IsOptional, IsString, Length, Matches, MaxLength } from 'class-validator'


export class CriarClienteDto {

    @IsString()
    @Length(3, 100, { message: 'Informe o nome com 3 a 100 caracteres.' })
    nome_cliente!: string;

    // DDD + numeros, só digitos
    @Matches(/^[1-9]{2}(?:9\d{8}|[2-8]\d{7})$/, { message: 'Informe um telefone valido com DDD'})
    telefone_cliente!: string;

    @IsOptional()
    @IsEmail({}, {message: 'Informe um e-mail válido.' })
    @MaxLength(120)
    email_cliente?: string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    observacao_cliente?: string;
}
