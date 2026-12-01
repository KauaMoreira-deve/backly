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
    const [pesquisa, setPesquisa] = useState("");

    const resultadoFiltrado = props.clientes.filter((cliente) => {

        return cliente.nome.toLowerCase().includes(pesquisa.toLowerCase());

    });

    return (
        <>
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
                    </tbody>
                </table>

            </div>
        </>
    )
}
