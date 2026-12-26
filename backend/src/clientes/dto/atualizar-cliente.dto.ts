import { PartialType } from "@nestjs/mapped-types";
import { CriarClienteDto } from "./criarCliente.dto";

export class AtualizarClienteDto extends PartialType(CriarClienteDto) {}