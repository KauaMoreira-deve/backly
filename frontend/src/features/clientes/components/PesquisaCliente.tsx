"use client";

import { useEffect, useState } from "react";
import { SearchIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { atualizarCliente, removerCliente, criarCliente, listarClientes, type Cliente } from "../api";
import { formatTelefone } from "../utils";

// Cor da etiqueta de cada status do banco
const coresStatus: Record<string, string> = {
    nova: "bg-accent text-accent-foreground",
    ativa: "bg-emerald-50 text-emerald-700",
    sumida: "bg-amber-50 text-amber-800",
    recuperada: "bg-violet-50 text-violet-700",
};

// Classes repetidas na tabela
const cabecalho = "h-11 bg-muted/60 px-5 text-xs text-muted-foreground";
const aviso = "py-14 text-center text-muted-foreground";

export function PesquisaCliente() {
    // Lista de clientes vinda da API
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erroLista, setErroLista] = useState("");
    const [clienteEditando, setClienteEditando] = useState<Cliente | null>(null);
    // Texto digitado no campo de pesquisa
    const [pesquisa, setPesquisa] = useState("");

    // Modal "Novo cliente" e os campos do formulário
    const [modalAberto, setModalAberto] = useState(false);
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone] = useState("");
    const [erro, setErro] = useState("");



    // Quando a tela abre, busca os clientes na API (uma vez só)
    useEffect(() => {
        async function carregar() {
            try {
                const dados = await listarClientes();
                setClientes(dados);
            } catch {
                setErroLista("Não foi possível carregar os clientes.");
            } finally {
                setCarregando(false);
            }
        }

        carregar();
    }, []);

    // Só os clientes cujo nome contém o texto pesquisado
    const resultadoFiltrado = clientes.filter((cliente) => {
        return cliente.nome_cliente.toLowerCase().includes(pesquisa.toLowerCase());
    });

    // Abre o modal vazio, para cadastrar
    function abrirModal() {
        setClienteEditando(null);
        setNome("");
        setEmail("");
        setTelefone("");
        setErro("");
        setModalAberto(true);
    }

    // Abre o modal já preenchido com os dados do cliente, para editar
    function abrirEdicao(cliente: Cliente) {
        setClienteEditando(cliente);
        setNome(cliente.nome_cliente);
        setEmail(cliente.email_cliente ?? "");
        setTelefone(cliente.telefone_cliente);
        setErro("");
        setModalAberto(true);
    }

    async function salvarCliente() {
        const nomeLimpo = nome.trim();
        const telefoneLimpo = telefone.replace(/\D/g, "");
        const emailLimpo = email.trim();

        if (nomeLimpo === "" || telefoneLimpo === "") {
            setErro("Preencha o nome e o telefone.");
            return;
        }

        if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
            setErro("Insira um número de telefone válido, com DDD.");
            return;
        }

        if (emailLimpo !== "" && (!emailLimpo.includes("@") || !emailLimpo.includes("."))) {
            setErro("Insira um e-mail válido.");
            return;
        }

        const dados = {
            nome_cliente: nomeLimpo,
            telefone_cliente: telefoneLimpo,
            email_cliente: emailLimpo || null,
        };

        try {
            if (clienteEditando) {
                // EDITAR: manda para a API e troca na lista só o cliente editado
                const atualizado = await atualizarCliente(clienteEditando.id_cliente, dados);
                setClientes((lista) =>
                    lista.map((c) => (c.id_cliente === atualizado.id_cliente ? atualizado : c)),
                );
            } else {
                // CADASTRAR: manda para a API e coloca o novo no fim da lista
                const novo = await criarCliente(dados);
                setClientes((lista) => [...lista, novo]);
            }

            setModalAberto(false);
        } catch (e) {
            setErro((e as Error).message);
        }
    }

    async function apagarCliente(cliente: Cliente) {
        const confirmou = window.confirm(`Apagar ${cliente.nome_cliente}?`);

        if (!confirmou) return;

        try {
            await removerCliente(cliente.id_cliente);

            setClientes((lista) => lista.filter((c) => c.id_cliente !== cliente.id_cliente));

        } catch (e) {
            alert((e as Error).message);
        }
    }

    return (
        <>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                    <SearchIcon
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        type="text"
                        placeholder="Pesquisar cliente..."
                        value={pesquisa}
                        onChange={(event) => setPesquisa(event.target.value)}
                        className="h-10 bg-card pr-3 pl-9"
                    />
                </div>

                <Button onClick={abrirModal} className="h-10 px-4">
                    Novo cliente
                </Button>
            </div>

            {modalAberto && (
                <div className="fixed inset-0 z-70 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs animate-in fade-in-0 duration-150">
                    <div className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-popover p-6 text-popover-foreground shadow-xl animate-in zoom-in-95 duration-150">
                        <h2 className="text-lg font-semibold tracking-tight">Adicionar Cliente</h2>
                        <form className="mt-5 flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="nome">Nome</Label>
                                <Input
                                    type="text"
                                    id="nome"
                                    value={nome}
                                    onChange={(event) => setNome(event.target.value)}
                                    className="h-10 px-3"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className="h-10 px-3"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="telefone">Telefone</Label>
                                <Input
                                    type="text"
                                    id="telefone"
                                    value={telefone}
                                    onChange={(event) => setTelefone(event.target.value)}
                                    className="h-10 px-3"
                                />
                            </div>

                            {erro && (
                                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                                    {erro}
                                </p>
                            )}

                            <div className="mt-2 flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setModalAberto(false)}
                                    className="h-10 px-4"
                                >
                                    Cancelar
                                </Button>
                                <Button type="button" onClick={salvarCliente} className="h-10 px-4">
                                    Adicionar
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="mt-4 overflow-hidden rounded-2xl border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead className={cabecalho}>Nome</TableHead>
                            <TableHead className={cabecalho}>Email</TableHead>
                            <TableHead className={cabecalho}>Telefone</TableHead>
                            <TableHead className={cabecalho}>Status</TableHead>
                            <TableHead className={`${cabecalho} text-right`}>Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {carregando && (
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={5} className={aviso}>Carregando clientes...</TableCell>
                            </TableRow>
                        )}

                        {erroLista && (
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={5} className={`${aviso} text-destructive`}>{erroLista}</TableCell>
                            </TableRow>
                        )}

                        {resultadoFiltrado.map((cliente) => (
                            <TableRow key={cliente.id_cliente}>
                                <TableCell className="px-5 py-3.5 font-medium">{cliente.nome_cliente}</TableCell>
                                <TableCell className="px-5 py-3.5 text-muted-foreground">{cliente.email_cliente ?? "-"}</TableCell>
                                <TableCell className="px-5 py-3.5 text-muted-foreground tabular-nums">{formatTelefone(cliente.telefone_cliente)}</TableCell>
                                <TableCell className="px-5 py-3.5">
                                    <Badge className={`h-6 px-2.5 capitalize ${coresStatus[cliente.status_cliente] ?? "bg-muted text-muted-foreground"}`}>
                                        {cliente.status_cliente}
                                    </Badge>
                                </TableCell>

                                <TableCell className="px-5 py-3.5">
                                    <div className="-mr-2.5 flex justify-end gap-1">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            onClick={() => abrirEdicao(cliente)}
                                        >
                                            Editar
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            onClick={() => apagarCliente(cliente)}
                                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                        >
                                            Apagar
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}

                        {!carregando && !erroLista && resultadoFiltrado.length === 0 && (
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={5} className={aviso}>
                                    <p>Nenhum cliente encontrado!</p>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </>
    )
}
