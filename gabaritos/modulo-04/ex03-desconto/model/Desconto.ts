import type { TipoDesconto } from "../types/TipoDesconto.ts";

export class Desconto {
    private tipo: TipoDesconto;
    private valor: number;
    private cumulativo: boolean;

    // Constructor PRIVADO: só a própria classe (as fábricas abaixo) pode chamar
    // "new Desconto(...)". Quem usa a classe é obrigado a escolher uma fábrica.
    private constructor(tipo: TipoDesconto, valor: number, cumulativo: boolean) {
        this.tipo = tipo;
        this.valor = valor;
        this.cumulativo = cumulativo;
    }

    // Em TypeScript 10 e 10.0 são o MESMO valor (tudo é number), então não dá para
    // sobrecarregar por "int" x "double". O que diferencia os dois jeitos de criar
    // é o NOME da fábrica, e isso deixa a chamada mais clara que o próprio Java.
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
        // Nunca devolve preço negativo
        if (resultado < 0) {
            resultado = 0;
        }
        return resultado;
    }

    exibirDados(): void {
        console.log(`Desconto [tipo=${this.tipo}, valor=${this.valor.toFixed(2)}, cumulativo=${this.cumulativo}]`);
    }
}
