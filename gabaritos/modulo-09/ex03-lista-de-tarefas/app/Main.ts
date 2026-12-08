import { createInterface } from "node:readline/promises";
import { Tarefa } from "../model/Tarefa.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const tarefas: Tarefa[] = [];

function exibirMenu(): void {
    console.log("\n=== LISTA DE TAREFAS ===");
    console.log("1. Adicionar tarefa");
    console.log("2. Listar todas");
    console.log("3. Marcar como concluida");
    console.log("4. Remover tarefa");
    console.log("5. Listar apenas pendentes");
    console.log("0. Sair");
}

function listar(lista: Tarefa[]): void {
    if (lista.length === 0) {
        console.log("Nenhuma tarefa cadastrada.");
        return;
    }
    for (const [posicao, tarefa] of lista.entries()) {
        console.log(`${posicao + 1} - ${tarefa}`);
    }
}

async function adicionar(): Promise<void> {
    const descricao = await teclado.lerTexto("Descricao: ");
    const prioridade = await teclado.lerInteiro("Prioridade (1-baixa, 2-media, 3-alta): ", 1, 3);
    tarefas.push(new Tarefa(descricao, prioridade));
    console.log("Tarefa adicionada.");
}

async function escolher(pergunta: string): Promise<number | undefined> {
    listar(tarefas);
    if (tarefas.length === 0) {
        return undefined;
    }
    return (await teclado.lerInteiro(pergunta, 1, tarefas.length)) - 1;
}

async function concluir(): Promise<void> {
    const posicao = await escolher("Numero da tarefa concluida: ");
    if (posicao === undefined) {
        return;
    }
    // Muda o objeto que já está na lista
    tarefas[posicao].marcarComoConcluida();
    console.log("Tarefa marcada como concluida.");
}

async function remover(): Promise<void> {
    const posicao = await escolher("Numero da tarefa a remover: ");
    if (posicao === undefined) {
        return;
    }
    tarefas.splice(posicao, 1);
    console.log("Tarefa removida.");
}

let opcao = -1;
while (opcao !== 0) {
    exibirMenu();
    opcao = await teclado.lerInteiro("Escolha uma opcao: ", 0, 5);
    switch (opcao) {
        case 1:
            await adicionar();
            break;
        case 2:
            listar(tarefas);
            break;
        case 3:
            await concluir();
            break;
        case 4:
            await remover();
            break;
        case 5:
            listar(tarefas.filter((t) => !t.concluida));
            break;
    }
}
console.log("Encerrando o programa.");
rl.close();
