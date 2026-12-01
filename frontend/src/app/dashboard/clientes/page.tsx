import type { Metadata } from "next"
import { PesquisaCliente } from "@/features/clientes/components/PesquisaCliente";

export const metadata: Metadata = {
  title: "Clientes",
};

const clientes =
  [
    { id: 1, nome: "João Silva", email: "joao.silva@example.com", telefone: "(11) 98765-4321", ativo: true },
    { id: 2, nome: "Maria Santos", email: "maria.santos@example.com", telefone: "(11) 98765-4321", ativo: true },
    { id: 3, nome: "Carlos Oliveira", email: "carlos.oliveira@example.com", telefone: "(11) 98765-4321", ativo: false },
  ];

/**
 * Server Component: hoje entrega os dados fictícios; futuramente buscará
 * os clientes na API NestJS e repassará o resultado como `initialClientes`.
 */
export default function ClientesPage() {
  return (
    <div>
      <div className="flex justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold">Clientes</h1>

          <p className="text-lg text-gray-600">Gerencie os clientes do seu estabelecimento.</p>
        </div>

        <div className="flex flex-col gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg">+
            Novo cliente
          </button>
        </div>

      </div>

      <div className="mt-6">

        <PesquisaCliente clientes={clientes} />
      </div>
          
    </div>

    
  );
};




  
