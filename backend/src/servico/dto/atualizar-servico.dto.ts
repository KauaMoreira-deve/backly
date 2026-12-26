import { PartialType } from "@nestjs/mapped-types";
import { IsBoolean, IsOptional } from "class-validator";
import { CriarServicoDto } from "./CriarServico.dto";

export class AtualizarServicoDto extends PartialType(CriarServicoDto){
    @IsOptional()
    @IsBoolean()
    ativo_servico?: boolean;
}