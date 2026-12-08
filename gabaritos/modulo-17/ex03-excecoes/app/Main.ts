import { createInterface } from "node:readline/promises";
import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { ValorInvalidoError } from "../exception/ValorInvalidoError.ts";
import { Banco } from "../model/Banco.ts";
import type { Conta } from "../model/Conta.ts";
import { ContaCorrente } from "../model/ContaCorrente.ts";
import { ContaPoupanca } from "../model/ContaPoupanca.ts";
import { ContaSalario } from "../model/ContaSalario.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const banco = new Banco();
const contas: Conta[] = [];

// O único lugar que precisa saber quais tipos existem é o que cria
function novaConta(tipo: number, numero: number, titular: string): Conta {
    switch (tipo) {
        case 1:
            return new ContaCorrente(numero, titular);
        case 2:
            return new ContaPoupanca(numero, titular);
        default:
            return new ContaSalario(numero, titular);
    }
}

async function criarConta(): Promise<void> {
    const titular = await teclado.lerTexto("Nome do titular: ");
    const tipo = await teclado.lerInteiro("Tipo (1-Corrente, 2-Poupanca, 3-Salario): ", 1, 3);
    const numero = contas.length + 1;
    const conta = novaConta(tipo, numero, titular);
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
    banco.processarTodas(contas);
    console.log("Operacoes mensais processadas.");
}

function explicar(erro: unknown): string {
    if (erro instanceof SaldoInsuficienteError) {
        return `saldo insuficiente. Faltam R$ ${erro.faltante.toFixed(2)}.`;
    }
    if (erro instanceof ValorInvalidoError) {
        return "o valor precisa ser maior que zero.";
    }
    throw erro;
}

async function executar(opcao: number): Promise<void> {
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

let opcao = -1;
while (opcao !== 0) {
    console.log("\n1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair");
    opcao = await teclado.lerInteiro("Escolha uma opcao: ", 0, 6);
    // Um try só cobre todas as operações do menu
    try {
        await executar(opcao);
    } catch (erro) {
        console.log(`Operacao recusada: ${explicar(erro)}`);
    }
}
console.log("Sistema encerrado.");
rl.close();
