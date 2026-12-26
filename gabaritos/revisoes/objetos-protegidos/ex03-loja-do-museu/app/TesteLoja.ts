import { Caixa } from "../model/Caixa.ts";
import { Produto } from "../model/Produto.ts";

const postal = new Produto("Cartao-postal", 4, 6);
const catalogo = new Produto("Catalogo", -5);
const caixa = new Caixa();

console.log(`6 postais: ${caixa.vender(postal, 6)}`);
console.log(`5 postais: ${caixa.vender(postal, 5)}`);
console.log(`2 postais: ${caixa.vender(postal, 2)}`);
console.log(`1 catalogo: ${caixa.vender(catalogo, 1)}`);
catalogo.repor(10);
console.log(`3 catalogos: ${caixa.vender(catalogo, 3)}`);

console.log(`Total: R$ ${caixa.total.toFixed(2)}`);
console.log(`${postal.nome}: ${postal.estoque}`);
console.log(`${catalogo.nome}: ${catalogo.estoque}`);
