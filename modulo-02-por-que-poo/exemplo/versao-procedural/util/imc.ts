import type { ClassificacaoImc } from "../../types/ClassificacaoImc.ts";
import type { Pessoa } from "../types/Pessoa.ts";

// Funcoes soltas: cada uma recebe a pessoa como argumento, a cada chamada.
// Os dados moram em um lugar (types/Pessoa.ts) e o comportamento em outro (aqui).

export function calcularImc(pessoa: Pessoa): number {
    return pessoa.peso / (pessoa.altura * pessoa.altura);
}

export function classificarImc(pessoa: Pessoa): ClassificacaoImc {
    const imc = calcularImc(pessoa);
    if (imc < 18.5) {
        return "abaixo do peso";
    } else if (imc < 25.0) {
        return "peso normal";
    } else if (imc < 30.0) {
        return "sobrepeso";
    } else {
        return "obesidade";
    }
}

export function descreverResultado(pessoa: Pessoa): string {
    return `${pessoa.nome}: IMC ${calcularImc(pessoa).toFixed(2)} (${classificarImc(pessoa)})`;
}
