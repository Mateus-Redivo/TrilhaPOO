import { createInterface } from "node:readline/promises";
import { NotaIndisponivelError } from "../exception/NotaIndisponivelError.ts";
import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { ValorInvalidoError } from "../exception/ValorInvalidoError.ts";
import { ContaCaixa } from "../model/ContaCaixa.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const conta = new ContaCaixa(100);

async function lerValor(pergunta: string): Promise<number> {
    // Texto que não é número vira NaN, e a conta recusa
    return Number(await rl.question(pergunta));
}

function explicar(erro: unknown): string {
    if (erro instanceof SaldoInsuficienteError) {
        return `Saldo insuficiente. Faltam R$ ${erro.faltante.toFixed(2)}.`;
    }
    if (erro instanceof NotaIndisponivelError) {
        return erro.message;
    }
    if (erro instanceof ValorInvalidoError) {
        return "Digite um numero maior que zero.";
    }
    // Erro desconhecido é defeito do programa: não esconda
    throw erro;
}

let opcao = "";
while (opcao !== "0") {
    console.log("\n1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair");
    opcao = (await rl.question("Escolha uma opcao: ")).trim();

    try {
        switch (opcao) {
            case "1":
                conta.sacar(await lerValor("Valor do saque: "));
                console.log("Saque realizado. Retire suas notas.");
                break;
            case "2":
                conta.depositar(await lerValor("Valor do deposito: "));
                console.log("Deposito realizado.");
                break;
            case "3":
                console.log(`Saldo: R$ ${conta.saldo.toFixed(2)}`);
                break;
            case "0":
                console.log("Ate logo.");
                break;
            default:
                console.log("Opcao inexistente.");
        }
    } catch (erro) {
        console.log(`Nao foi possivel concluir: ${explicar(erro)}`);
    } finally {
        console.log("--- operacao encerrada ---");
    }
}

rl.close();
