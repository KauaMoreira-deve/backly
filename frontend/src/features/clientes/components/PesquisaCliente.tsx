"use client";

import { useState } from "react";


type Cliente = {
    id: number;
    nome: string;
    email: string;
    telefone: string;
    ativo: boolean;
};

type Props = {
    clientes: Cliente[];
}



export function PesquisaCliente(props: Props) {



    //pesquisa armazena o valor do input de pesquisa, e setPesquisa é a função para atualizar esse valor
    const [pesquisa, setPesquisa] = useState("");

    const [clientesCriar, setClientesCriar] = useState<Cliente[]>([...props.clientes]);

    const resultadoFiltrado = clientesCriar.filter((cliente) => {
        return cliente.nome.toLowerCase().includes(pesquisa.toLowerCase());
    });


    const [modalAberto, setModalAberto] = useState(false);

    function abrirModal() {
        setModalAberto(true);
        setErro("")
    }

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone] = useState("");
    const [erro, setErro] = useState("");
    email.includes("@")




    function adicionarCliente() {

        const nomeLimpo = nome.trim();
        const telefoneLimpo = telefone.replace(/\D/g, "")

        if (nomeLimpo === "" || email.trim() === "" || telefone.trim() === "") {
            setErro("Preencha todos os campos")
            return
        }

        if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
            setErro("Insira um numero de telefone valido!")
            return
        }

        if (!email.includes("@") || !email.includes(".")) {
            setErro("Insira um e-mail válido!");
            return;
        }

        setErro("")


        setClientesCriar((clientes) => {

            const maiorId = Math.max(...clientes.map((c) => c.id), 0)

            const proximoId = maiorId + 1




            const novoCliente: Cliente = {
                id: proximoId,
                nome: nomeLimpo,
                email: email.trim(),
                telefone: telefoneLimpo,
                ativo: true
            };

            return [...clientes, novoCliente]

        })

        setNome("");
        setEmail("");
        setTelefone("");
        setModalAberto(false);

    }




    return (
        <>

            <div className="flex flex-col gap-4">
                <button onClick={abrirModal} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg">
                    Novo cliente
                </button>

                {modalAberto && (
                    <div className="fixed inset-0 z-70 bg-black/50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-lg">
                            <h2 className="text-xl font-bold mb-4">Adicionar Cliente</h2>
                            <form>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nome">
                                        Nome
                                    </label>
                                    <input
                                        type="text"
                                        id="nome"
                                        value={nome}
                                        onChange={(event) => setNome(event.target.value)}
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="telefone">
                                        Telefone
                                    </label>
                                    <input
                                        type="text"
                                        id="telefone"
                                        value={telefone}
                                        onChange={(event) => setTelefone(event.target.value)}
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <button
                                        type="button"
                                        onClick={() => setModalAberto(false)}
                                        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={adicionarCliente}
                                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        Adicionar
                                    </button>


                                </div>

                                {erro && (
                                    <p className="text-red-500 text-sm mt-2">
                                        Preencha todos os campos corretamente!!
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                )}
            </div>


            <div className="mt-6">
                <input
                    type="text"
                    placeholder="Pesquisar cliente..."
                    value={pesquisa}
                    onChange={(event) => setPesquisa(event.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
                />
            </div>

            <div className="mt-6">

                <table className="w-full border-collapse">
                    <thead>
                        <tr>
                            <th className="px-4 py-3 text-left">Nome</th>
                            <th className="px-4 py-3 text-left">Email</th>
                            <th className="px-4 py-3 text-left">Telefone</th>
                            <th className="px-4 py-3 text-left">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resultadoFiltrado.map((cliente) => (
                            <tr key={cliente.id} className="bg-gray-200 border-b hover:bg-gray-100">
                                <td className="border border-gray-800 px-4 py-2">{cliente.nome}</td>
                                <td className="border border-gray-800 px-4 py-2">{cliente.email}</td>
                                <td className="border border-gray-800 px-4 py-2">{cliente.telefone}</td>
                                <td className="border border-gray-800 px-4 py-2">{cliente.ativo ? "ATIVO" : "INATIVO"}</td>
                            </tr>
                        ))}

                        {resultadoFiltrado.length === 0 && (
                            <tr>
                                <td colSpan={4} className="border border-gray-800 px-4 py-2 text-center">
                                    <p>Nenhum cliente encontrado!</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>



            </div>
        </>
    )
}
