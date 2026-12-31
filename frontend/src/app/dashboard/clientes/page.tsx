import type { Metadata } from "next"
import { PesquisaCliente } from "@/features/clientes/components/PesquisaCliente";

export const metadata: Metadata = {
  title: "Clientes",
};

/**
 * Página de clientes. Os dados vêm da API dentro do PesquisaCliente.
 */
export default function ClientesPage() {
  return (
    <div>
      <div className="flex justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Clientes</h1>
          <p className="mt-1 text-sm text-muted-foreground">Gerencie os clientes do seu estabelecimento.</p>
        </div>
      </div>

      <div className="mt-6">
        <PesquisaCliente />
      </div>
    </div>
  );
}
