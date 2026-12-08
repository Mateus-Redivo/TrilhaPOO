import { Validacoes } from "../util/Validacoes.ts";

export class Termostato {
    private static readonly CONFORTO_MINIMO = 18;
    private static readonly CONFORTO_MAXIMO = 24;

    // Valores de partida seguros: se o construtor receber um trio impossível,
    // o objeto nasce com eles em vez de nascer quebrado
    private _minima: number = 16;
    private _maxima: number = 28;
    private _atual: number = 22;

    constructor(minima: number, maxima: number, atual: number) {
        // O par é validado junto: um setter de cada vez recusaria (40, 50),
        // porque 40 é maior que a máxima de partida
        if (
            Validacoes.dentroDaFaixaAbsoluta(minima) &&
            Validacoes.dentroDaFaixaAbsoluta(maxima) &&
            Validacoes.faixaValida(minima, maxima)
        ) {
            this._minima = minima;
            this._maxima = maxima;
        } else {
            console.log(`Erro: faixa invalida no construtor, usando ${this._minima} a ${this._maxima}.`);
        }

        if (Number.isInteger(atual) && Validacoes.valorNaFaixa(atual, this._minima, this._maxima)) {
            this._atual = atual;
        } else {
            this._atual = Math.round((this._minima + this._maxima) / 2);
            console.log(`Erro: temperatura atual fora da faixa, ajustada para ${this._atual}.`);
        }
    }

    get minima(): number {
        return this._minima;
    }

    get maxima(): number {
        return this._maxima;
    }

    get atual(): number {
        return this._atual;
    }

    set minima(novaMinima: number) {
        if (!Validacoes.dentroDaFaixaAbsoluta(novaMinima)) {
            this.avisarFaixaAbsoluta();
            return;
        }
        if (!Validacoes.faixaValida(novaMinima, this._maxima)) {
            console.log(`Erro: a temperatura minima deve ser menor que a maxima (${this._maxima}).`);
            return;
        }
        this._minima = novaMinima;
        this.reposicionarAtual();
    }

    set maxima(novaMaxima: number) {
        if (!Validacoes.dentroDaFaixaAbsoluta(novaMaxima)) {
            this.avisarFaixaAbsoluta();
            return;
        }
        if (!Validacoes.faixaValida(this._minima, novaMaxima)) {
            console.log(`Erro: a temperatura maxima deve ser maior que a minima (${this._minima}).`);
            return;
        }
        this._maxima = novaMaxima;
        this.reposicionarAtual();
    }

    aquecer(graus: number): void {
        if (!Number.isInteger(graus) || graus <= 0) {
            console.log("Erro: informe um numero inteiro positivo de graus.");
            return;
        }
        if (this._atual + graus > this._maxima) {
            console.log(`Erro: aquecer ${graus} graus passaria da maxima (${this._maxima}).`);
            return;
        }
        this._atual += graus;
        console.log(`Aquecido para ${this._atual} graus.`);
    }

    resfriar(graus: number): void {
        if (!Number.isInteger(graus) || graus <= 0) {
            console.log("Erro: informe um numero inteiro positivo de graus.");
            return;
        }
        if (this._atual - graus < this._minima) {
            console.log(`Erro: resfriar ${graus} graus ficaria abaixo da minima (${this._minima}).`);
            return;
        }
        this._atual -= graus;
        console.log(`Resfriado para ${this._atual} graus.`);
    }

    estaConfortavel(): boolean {
        return Validacoes.valorNaFaixa(this._atual, Termostato.CONFORTO_MINIMO, Termostato.CONFORTO_MAXIMO);
    }

    toString(): string {
        return `Termostato [minima=${this._minima}, maxima=${this._maxima}, atual=${this._atual}, confortavel=${this.estaConfortavel()}]`;
    }

    private avisarFaixaAbsoluta(): void {
        console.log(
            `Erro: temperatura fora da faixa permitida (${Validacoes.MINIMA_ABSOLUTA} a ${Validacoes.MAXIMA_ABSOLUTA}).`,
        );
    }

    // Mudar a faixa pode deixar a temperatura atual de fora
    private reposicionarAtual(): void {
        if (this._atual < this._minima) {
            this._atual = this._minima;
            console.log(`Aviso: temperatura atual ajustada para a nova minima (${this._minima}).`);
        } else if (this._atual > this._maxima) {
            this._atual = this._maxima;
            console.log(`Aviso: temperatura atual ajustada para a nova maxima (${this._maxima}).`);
        }
    }
}
