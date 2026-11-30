"use client"

import { SearchIcon, XIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

type ClientesSearchProps = {
  value: string
  onChange: (value: string) => void
}

export function ClientesSearch({ value, onChange }: ClientesSearchProps) {
  return (
    <InputGroup className="sm:max-w-sm">
      <InputGroupAddon>
        <SearchIcon aria-hidden />
      </InputGroupAddon>

      <InputGroupInput
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && value) {
            event.preventDefault()
            onChange("")
          }
        }}
        placeholder="Buscar por nome, telefone ou e-mail"
        aria-label="Buscar clientes por nome, telefone ou e-mail"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
      />

      {value && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Limpar busca"
            onClick={() => onChange("")}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}
