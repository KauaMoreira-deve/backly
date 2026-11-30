import { SearchXIcon, UserPlusIcon, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

type ClientesEmptyStateProps =
  | { variant: "empty"; onCreate: () => void }
  | { variant: "no-results"; query: string; onClearSearch: () => void }

export function ClientesEmptyState(props: ClientesEmptyStateProps) {
  if (props.variant === "no-results") {
    return (
      <Empty className="py-14">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchXIcon />
          </EmptyMedia>
          <EmptyTitle>Nenhum cliente encontrado</EmptyTitle>
          <EmptyDescription>
            Nenhum resultado para &ldquo;{props.query}&rdquo;. Confira a grafia
            ou tente buscar pelo telefone ou e-mail.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" onClick={props.onClearSearch}>
            Limpar busca
          </Button>
        </EmptyContent>
      </Empty>
    )
  }

  return (
    <Empty className="py-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <UsersIcon />
        </EmptyMedia>
        <EmptyTitle>Nenhum cliente cadastrado</EmptyTitle>
        <EmptyDescription>
          Cadastre seu primeiro cliente para organizar contatos, anotações e
          agendamentos em um só lugar.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={props.onCreate}>
          <UserPlusIcon data-icon="inline-start" />
          Cadastrar cliente
        </Button>
      </EmptyContent>
    </Empty>
  )
}
