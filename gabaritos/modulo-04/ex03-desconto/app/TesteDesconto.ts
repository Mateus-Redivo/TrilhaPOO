import { Desconto } from "../model/Desconto.ts";

// Desconto.percentual(10): fábrica de desconto percentual, cumulativo fica false (valor padrão)
const d1 = Desconto.percentual(10);
d1.exibirDados();
console.log(`Preco com desconto: ${d1.aplicarSobre(200).toFixed(2)}`);

console.log();
// Desconto.fixo(15): fábrica de desconto em reais. Escrever 15 ou 15.0 dá no mesmo,
// porque em TypeScript os dois são o mesmo number. Por isso a diferença está no
// NOME da fábrica, e não no tipo do argumento.
const d2 = Desconto.fixo(15);
d2.exibirDados();
console.log(`Preco com desconto: ${d2.aplicarSobre(200).toFixed(2)}`);

console.log();
// Desconto.percentual(20, true): mesma fábrica, agora passando o segundo argumento
const d3 = Desconto.percentual(20, true);
d3.exibirDados();
console.log(`Preco com desconto: ${d3.aplicarSobre(200).toFixed(2)}`);

console.log();
// Desconto fixo maior que o preço: o resultado para em zero
const d4 = Desconto.fixo(500);
console.log(`Preco com desconto fixo de 500 sobre 200: ${d4.aplicarSobre(200).toFixed(2)}`);
