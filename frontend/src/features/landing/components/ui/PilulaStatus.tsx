import { cn } from "@/lib/utils"

type PilulaStatusProps = {
  className?: string
}

/** Pílula com bolinha verde: "Agenda + recuperação de clientes no WhatsApp". */
export function PilulaStatus({ className }: PilulaStatusProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full whitespace-nowrap border border-bk-line bg-bk-surface px-3.5 py-2",
        "text-sm leading-[1.4] font-medium text-bk-ink-2",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-bk-success ring-[3px] ring-bk-success-soft" />
      Agenda + recuperação de clientes no WhatsApp
    </span>
  )
}
