import type { TipoDesconto } from "../types/TipoDesconto.ts";

export class Desconto {
    private tipo: TipoDesconto;
    private valor: number;
    private cumulativo: boolean;

    // Constructor PRIVADO: so a propria classe (as fabricas abaixo) pode chamar
    // "new Desconto(...)". Quem usa a classe e obrigado a escolher uma fabrica.
    private constructor(tipo: TipoDesconto, valor: number, cumulativo: boolean) {
        this.tipo = tipo;
        this.valor = valor;
        this.cumulativo = cumulativo;
    }

    // Em TypeScript 10 e 10.0 sao o MESMO valor (tudo e number), entao nao da para
    // sobrecarregar por "int" x "double". O que diferencia os dois jeitos de criar
    // e o NOME da fabrica, e isso deixa a chamada mais clara que o proprio Java.
    static percentual(percentual: number, cumulativo: boolean = false): Desconto {
        return new Desconto("percentual", percentual, cumulativo);
    }

    static fixo(valorFixo: number): Desconto {
        return new Desconto("fixo", valorFixo, false);
    }

    aplicarSobre(preco: number): number {
        let resultado: number;
        if (this.tipo === "percentual") {
            resultado = preco - (preco * this.valor) / 100;
        } else {
            resultado = preco - this.valor;
        }
        // nunca devolve preco negativo
        if (resultado < 0) {
            resultado = 0;
        }
        return resultado;
    }

    exibirDados(): void {
        console.log(`Desconto [tipo=${this.tipo}, valor=${this.valor.toFixed(2)}, cumulativo=${this.cumulativo}]`);
    }
}
