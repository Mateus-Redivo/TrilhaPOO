import { Boleto } from "../model/Boleto.ts";
import { Cartao } from "../model/Cartao.ts";
import type { MeioDePagamento } from "../types/MeioDePagamento.ts";

const pagamentos: MeioDePagamento[] = [
    new Boleto(200, -3),
    new Boleto(150, 5),
    new Cartao(300, 3),
    new Cartao(100, 1),
];

let total = 0;
for (const pagamento of pagamentos) {
    const valor = pagamento.valorAPagar();
    console.log(`${pagamento.descricao}: R$ ${valor.toFixed(2)}`);
    total += valor;
}
console.log(`Total geral: R$ ${total.toFixed(2)}`);
