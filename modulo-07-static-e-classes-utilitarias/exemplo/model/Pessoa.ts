import { FAIXA_ETARIA } from "../types/FaixaEtaria.ts";
import type { FaixaEtaria } from "../types/FaixaEtaria.ts";
import { formatarAltura } from "../util/formatacao.ts";
import { Validacoes } from "../util/Validacoes.ts";

export class Pessoa {
    // Constante da classe: uma cópia só, que o tsc não deixa reatribuir
    static readonly ALTURA_PADRAO: number = 1.7;

    // Estado da classe: um contador compartilhado por todas as pessoas
    private static _totalCriadas: number = 0;

    private _nome: string = "Sem nome";
    private _idade: number = 0;
    private _altura: number = Pessoa.ALTURA_PADRAO;

    constructor(nome: string, idade: number, altura: number = Pessoa.ALTURA_PADRAO) {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
        Pessoa._totalCriadas++;
    }

    // Só leitura: de fora dá para consultar o total, não para mudar
    static get totalCriadas(): number {
        return Pessoa._totalCriadas;
    }

    get nome(): string {
        return this._nome;
    }

    get idade(): number {
        return this._idade;
    }

    get altura(): number {
        return this._altura;
    }

    get faixaEtaria(): FaixaEtaria {
        if (this._idade < 12) {
            return FAIXA_ETARIA.CRIANCA;
        }
        if (this._idade < 18) {
            return FAIXA_ETARIA.ADOLESCENTE;
        }
        return FAIXA_ETARIA.ADULTO;
    }

    // O setter não conhece mais a regra: ele pergunta a Validacoes
    set nome(novoNome: string) {
        if (!Validacoes.nomeValido(novoNome)) {
            console.log("Erro: nome invalido (vazio ou com numeros).");
            return;
        }
        this._nome = novoNome;
    }

    set idade(novaIdade: number) {
        if (!Validacoes.idadeValida(novaIdade)) {
            console.log(`Erro: idade invalida: ${novaIdade}`);
            return;
        }
        this._idade = novaIdade;
    }

    set altura(novaAltura: number) {
        if (!Validacoes.alturaValida(novaAltura)) {
            console.log(`Erro: altura invalida: ${novaAltura}`);
            return;
        }
        this._altura = novaAltura;
    }

    toString(): string {
        return `Pessoa [nome=${this._nome}, idade=${this._idade}, altura=${formatarAltura(this._altura)}]`;
    }
}
