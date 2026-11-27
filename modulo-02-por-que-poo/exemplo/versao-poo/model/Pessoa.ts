import type { ClassificacaoImc } from "../../types/ClassificacaoImc.ts";

// Versao orientada a objetos da Calculadora de IMC.
// Compare com ../../versao-procedural/: aqui os DADOS (peso, altura) e os
// COMPORTAMENTOS (calcular, classificar) vivem juntos dentro de uma unica classe.
// (Os detalhes da sintaxe de classe sao o assunto do modulo 03.)
export class Pessoa {
    readonly nome: string;
    private peso: number;   // em quilogramas
    private altura: number; // em metros

    constructor(nome: string, peso: number, altura: number) {
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }

    // O calculo do IMC pertence a Pessoa: quem tem peso e altura e ela.
    // Na versao procedural, a pessoa precisava ser passada como argumento.
    calcularImc(): number {
        return this.peso / (this.altura * this.altura);
    }

    // A classificacao tambem e responsabilidade da propria Pessoa.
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
