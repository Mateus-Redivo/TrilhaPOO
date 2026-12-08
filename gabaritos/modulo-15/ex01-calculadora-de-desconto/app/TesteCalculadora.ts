import { PercentualInvalidoError } from "../exception/PercentualInvalidoError.ts";
import { CalculadoraDeDesconto } from "../model/CalculadoraDeDesconto.ts";

for (const percentual of [10, 150]) {
    try {
        const final = CalculadoraDeDesconto.aplicar(200, percentual);
        console.log(`Resultado: R$ ${final.toFixed(2)}`);
    } catch (erro) {
        if (!(erro instanceof PercentualInvalidoError)) {
            throw erro;
        }
        console.log(`Erro: ${erro.message}`);
    } finally {
        console.log("Calculo finalizado.");
    }
}
