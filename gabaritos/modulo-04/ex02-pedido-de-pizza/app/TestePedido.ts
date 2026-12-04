import { Pedido } from "../model/Pedido.ts";
import { Pizza } from "../model/Pizza.ts";

const calabresa = new Pizza("Calabresa", "grande"); // Dois argumentos: nenhum valor padrão usado
const marguerita = new Pizza("Marguerita");         // Um argumento: tamanho vira "media"
const padrao = new Pizza();                         // Nenhum argumento: Mussarela, media

const pedido = new Pedido(1001, calabresa, marguerita);
pedido.exibirPedido();

console.log();
console.log(`Total de fatias no pedido: ${pedido.calcularTotalDeFatias()}`);

console.log();
console.log("Pizza padrao (fora do pedido, so para demonstrar o terceiro jeito de criar):");
padrao.exibirDados();
