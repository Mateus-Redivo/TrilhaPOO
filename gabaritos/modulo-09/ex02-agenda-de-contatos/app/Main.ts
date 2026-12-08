import { createInterface } from "node:readline/promises";
import { Agenda } from "../model/Agenda.ts";
import { Contato } from "../model/Contato.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const agenda = new Agenda();

function exibirMenu(): void {
    console.log("\n=== AGENDA DE CONTATOS ===");
    console.log("1. Adicionar contato");
    console.log("2. Listar todos");
    console.log("3. Buscar por nome");
    console.log("4. Marcar/desmarcar favorito");
    console.log("5. Remover contato");
    console.log("6. Listar apenas favoritos");
    console.log("0. Sair");
}

function mostrar(contatos: readonly Contato[], vazio: string): void {
    if (contatos.length === 0) {
        console.log(vazio);
        return;
    }
    for (const [posicao, contato] of contatos.entries()) {
        console.log(`${posicao + 1} - ${contato}`);
    }
}

async function adicionar(): Promise<void> {
    const nome = await teclado.lerTexto("Nome: ");
    const telefone = await teclado.lerTexto("Telefone: ");
    let email = await teclado.lerTexto("E-mail: ");
    while (!Contato.emailValido(email)) {
        console.log("Erro: o e-mail deve conter @.");
        email = await teclado.lerTexto("E-mail: ");
    }
    agenda.adicionar(new Contato(nome, telefone, email));
    console.log("Contato adicionado com sucesso!");
}

async function buscar(): Promise<void> {
    const trecho = await teclado.lerTexto("Buscar por: ");
    mostrar(agenda.buscar(trecho), "Nenhum contato encontrado.");
}

// Devolve a posição escolhida, ou undefined se a agenda estiver vazia
async function escolher(): Promise<number | undefined> {
    mostrar(agenda.contatos, "Nenhum contato cadastrado.");
    if (agenda.contatos.length === 0) {
        return undefined;
    }
    return (await teclado.lerInteiro("Numero do contato: ", 1, agenda.contatos.length)) - 1;
}

async function alternarFavorito(): Promise<void> {
    const posicao = await escolher();
    if (posicao === undefined) {
        return;
    }
    agenda.contatos[posicao].alternarFavorito();
    console.log("Favorito atualizado.");
}

async function remover(): Promise<void> {
    const posicao = await escolher();
    if (posicao === undefined) {
        return;
    }
    agenda.remover(posicao);
    console.log("Contato removido.");
}

let opcao = -1;
while (opcao !== 0) {
    exibirMenu();
    opcao = await teclado.lerInteiro("Escolha uma opcao: ", 0, 6);
    switch (opcao) {
        case 1:
            await adicionar();
            break;
        case 2:
            mostrar(agenda.contatos, "Nenhum contato cadastrado.");
            break;
        case 3:
            await buscar();
            break;
        case 4:
            await alternarFavorito();
            break;
        case 5:
            await remover();
            break;
        case 6:
            mostrar(agenda.favoritos(), "Nenhum contato favorito.");
            break;
    }
}
console.log("Agenda encerrada.");
rl.close();
