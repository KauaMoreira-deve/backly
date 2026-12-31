const API_URL = process.env.NEXT_PUBLIC_API_URL

/** Pega a mensagem de erro que a API mandou (pode vir como texto ou lista de textos). */
function mensagemDeErro(corpo: { message?: string | string[] }, padrao: string): string {
    if (Array.isArray(corpo.message)) return corpo.message[0]
    return corpo.message ?? padrao
}

/** Cliente no formato que a API devolve. */
export type Cliente = {
    id_cliente: string
    nome_cliente: string
    telefone_cliente: string
    email_cliente: string | null
    status_cliente: string
    ultima_visita_cliente: string | null
}

/** GET /clientes → lista de clientes do banco */
export async function listarClientes(): Promise<Cliente[]> {
    const resposta = await fetch(`${API_URL}/clientes`)

    if (!resposta.ok) {
        throw new Error("Não foi possível carregar os clientes.")
    }

    return resposta.json()
}

export type novoCliente = {
    nome_cliente: string
    telefone_cliente: string
    email_cliente?: string | null
}

export async function criarCliente(dados: novoCliente): Promise<Cliente> {
    const resposta = await fetch(`${API_URL}/clientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    })

    const corpo = await resposta.json()

    if (!resposta.ok) {
        throw new Error(mensagemDeErro(corpo, "Não foi possivel cadastrar o cliente."))
    }

    return corpo;


}

export async function removerCliente(id: string): Promise<void> {
    const resposta = await fetch(`${API_URL}/clientes/${id}`, { method: "DELETE" })


    if (!resposta.ok) {
        const corpo = await resposta.json()
        throw new Error(corpo.message ?? "Não foi possivel apagar o cliente.")
    }
}

export async function atualizarCliente(id: string, dados: NovoCliente): Promise<Cliente>{
    const resposta = await fetch(`${API_URL}/clientes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    })

    const corpo = await resposta.json();

    if(!resposta.ok){
        throw new Error(mensagemDeErro(corpo, "Não foi possivel salvar o cliente."))
    }

    return corpo;
}

