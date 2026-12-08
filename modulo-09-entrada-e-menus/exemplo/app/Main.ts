import { createInterface } from "node:readline/promises";
import { Academia } from "../model/Academia.ts";
import { Aluno } from "../model/Aluno.ts";
import { PLANO } from "../types/Plano.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const academia = new Academia();

function exibirMenu(): void {
    console.log("\n===== MENU ACADEMIA =====");
    console.log("1 - Cadastrar aluno");
    console.log("2 - Remover aluno");
    console.log("3 - Listar alunos");
    console.log("0 - Sair");
}

async function cadastrar(): Promise<void> {
    const nome = await teclado.lerTexto("Nome: ");
    const idade = await teclado.lerInteiro("Idade: ", 14, 90);
    const opcao = await teclado.lerInteiro("Plano (1-Basico, 2-Premium): ", 1, 2);
    const plano = opcao === 1 ? PLANO.BASICO : PLANO.PREMIUM;
    academia.matricular(new Aluno(nome, idade, plano));
    console.log("Aluno cadastrado.");
}

function listar(): void {
    if (academia.alunos.length === 0) {
        console.log("Nao ha alunos cadastrados.");
        return;
    }
    // entries() entrega a posição e o item de cada volta
    for (const [posicao, aluno] of academia.alunos.entries()) {
        console.log(`${posicao + 1} - ${aluno}`);
    }
}

async function remover(): Promise<void> {
    listar();
    if (academia.alunos.length === 0) {
        return;
    }
    const numero = await teclado.lerInteiro("Numero do aluno: ", 1, academia.alunos.length);
    const removido = academia.remover(numero - 1);
    console.log(`Removido: ${removido?.nome}`);
}

let opcao = -1;
while (opcao !== 0) {
    exibirMenu();
    opcao = await teclado.lerInteiro("Escolha uma opcao: ", 0, 3);
    switch (opcao) {
        case 1:
            await cadastrar();
            break;
        case 2:
            await remover();
            break;
        case 3:
            listar();
            break;
    }
}
console.log("Encerrando o programa.");
rl.close();
