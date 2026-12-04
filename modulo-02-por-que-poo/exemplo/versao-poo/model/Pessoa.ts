import type { ClassificacaoImc } from "../../types/ClassificacaoImc.ts";

// Versão orientada a objetos da Calculadora de IMC.
// Compare com ../../versao-procedural/: aqui os DADOS (peso, altura) e os
// COMPORTAMENTOS (calcular, classificar) vivem juntos dentro de uma única classe.
// (Os detalhes da sintaxe de classe são o assunto do módulo 03.)
export class Pessoa {
    readonly nome: string;
    private peso: number;   // Em quilogramas
    private altura: number; // Em metros

    constructor(nome: string, peso: number, altura: number) {
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }

    // O cálculo do IMC pertence à Pessoa: quem tem peso e altura é ela.
    // Na versão procedural, a pessoa precisava ser passada como argumento.
    calcularImc(): number {
        return this.peso / (this.altura * this.altura);
    }

    // A classificação também é responsabilidade da própria Pessoa.
    classificarImc(): ClassificacaoImc {
        const imc = this.calcularImc();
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

    descreverResultado(): string {
        return `${this.nome}: IMC ${this.calcularImc().toFixed(2)} (${this.classificarImc()})`;
    }
}
