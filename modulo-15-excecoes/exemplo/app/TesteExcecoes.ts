import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { ValorInvalidoError } from "../exception/ValorInvalidoError.ts";
import { ContaSimples } from "../model/ContaSimples.ts";

const conta = new ContaSimples("Ana", 100);

// Um lugar só decide o que dizer para cada tipo de erro
function tentar(descricao: string, operacao: () => void): void {
    console.log(`\n=== ${descricao} ===`);
    try {
        operacao();
        console.log("Operacao concluida.");
    } catch (erro) {
        // erro é unknown: só depois do instanceof dá para usar os dados
        if (erro instanceof SaldoInsuficienteError) {
            console.log(erro.message);
            console.log(`Faltaram R$ ${erro.faltante.toFixed(2)}.`);
        } else if (erro instanceof ValorInvalidoError) {
            console.log(erro.message);
        } else {
            throw erro; // Não sei tratar: quem está acima decide
        }
    } finally {
        console.log(`Saldo de ${conta.titular}: R$ ${conta.saldo.toFixed(2)}`);
    }
}

tentar("Saque que funciona", () => conta.sacar(30));
tentar("Saque maior que o saldo", () => conta.sacar(500));
tentar("Deposito negativo", () => conta.depositar(-50));
tentar("Texto que nao e numero", () => conta.depositar(Number("abc")));

console.log("\n=== Erro traduzido, com a causa guardada ===");
try {
    try {
        JSON.parse("{ saldo: ");
    } catch (erro) {
        throw new Error("Nao foi possivel carregar a conta", { cause: erro });
    }
} catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
        console.log(`Causa: ${erro.cause instanceof Error ? erro.cause.name : "desconhecida"}`);
    }
}
