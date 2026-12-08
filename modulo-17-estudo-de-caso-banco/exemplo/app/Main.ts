import { createInterface } from "node:readline/promises";
import { Banco } from "../model/Banco.ts";
import type { Conta } from "../model/Conta.ts";
import { ContaCorrente } from "../model/ContaCorrente.ts";
import { ContaPoupanca } from "../model/ContaPoupanca.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const banco = new Banco();
const contas: Conta[] = [];

async function criarConta(): Promise<void> {
    const titular = await teclado.lerTexto("Nome do titular: ");
    const tipo = await teclado.lerInteiro("Tipo (1-Corrente, 2-Poupanca): ", 1, 2);
    const numero = contas.length + 1;
    const conta = tipo === 1 ? new ContaCorrente(numero, titular) : new ContaPoupanca(numero, titular);
    contas.push(conta);
    console.log(`Criada: ${conta}`);
}

async function buscarConta(): Promise<Conta | undefined> {
    const numero = await teclado.lerNumero("Numero da conta: ");
    const conta = contas.find((c) => c.numero === numero);
    if (conta === undefined) {
        console.log("Conta nao encontrada.");
    }
    return conta;
}

async function depositar(): Promise<void> {
    const conta = await buscarConta();
    if (conta === undefined) {
        return;
    }
    conta.depositar(await teclado.lerNumero("Valor do deposito: "));
    console.log(`Deposito realizado. ${conta}`);
}

async function sacar(): Promise<void> {
    const conta = await buscarConta();
    if (conta === undefined) {
        return;
    }
    conta.sacar(await teclado.lerNumero("Valor do saque: "));
    console.log(`Saque realizado. ${conta}`);
}

function listar(): void {
    if (contas.length === 0) {
        console.log("Nao ha contas cadastradas.");
    }
    for (const conta of contas) {
        console.log(`${conta}`);
    }
}

function fecharMes(): void {
    for (const conta of contas) {
        banco.processarMensal(conta);
    }
    console.log("Operacoes mensais processadas.");
}

let opcao = -1;
while (opcao !== 0) {
    console.log("\n1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair");
    opcao = await teclado.lerInteiro("Escolha uma opcao: ", 0, 6);
    switch (opcao) {
        case 1:
            await criarConta();
            break;
        case 2:
            await depositar();
            break;
        case 3:
            await sacar();
            break;
        case 4: {
            const conta = await buscarConta();
            if (conta !== undefined) {
                console.log(`${conta}`);
            }
            break;
        }
        case 5:
            listar();
            break;
        case 6:
            fecharMes();
            break;
    }
}
console.log("Sistema encerrado.");
rl.close();
