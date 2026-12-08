// As três regras do termostato, cada uma escrita uma vez. Nenhuma guarda estado:
// quem sabe qual é a máxima atual é o objeto Termostato.
export class Validacoes {
    static readonly MINIMA_ABSOLUTA = -50;
    static readonly MAXIMA_ABSOLUTA = 60;

    private constructor() {}

    // Regra 1: nenhum valor escapa dos limites do aparelho
    static dentroDaFaixaAbsoluta(temperatura: number): boolean {
        return (
            Number.isInteger(temperatura) &&
            temperatura >= Validacoes.MINIMA_ABSOLUTA &&
            temperatura <= Validacoes.MAXIMA_ABSOLUTA
        );
    }

    // Regra 2: fala sobre o par, por isso recebe os dois
    static faixaValida(minima: number, maxima: number): boolean {
        return minima < maxima;
    }

    // Regra 3: um valor dentro de uma faixa
    static valorNaFaixa(valor: number, minima: number, maxima: number): boolean {
        return valor >= minima && valor <= maxima;
    }
}
