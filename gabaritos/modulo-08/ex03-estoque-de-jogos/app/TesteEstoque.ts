import { Estoque } from "../model/Estoque.ts";
import { Jogo } from "../model/Jogo.ts";

const estoque = new Estoque();
estoque.adicionar(new Jogo("Corrida Extrema", "Corrida", 99.9, 5));
estoque.adicionar(new Jogo("Velocidade Maxima", "Corrida", 79.9, 0));
estoque.adicionar(new Jogo("Aventura Epica", "Aventura", 129.9, 3));
estoque.adicionar(new Jogo("Puzzle Mental", "Puzzle", 39.9, 10));
estoque.adicionar(new Jogo("Corrida Noturna", "Corrida", 89.9, 2));

console.log(`Valor total do estoque: R$ ${estoque.calcularValorTotal().toFixed(2)}`);
console.log(`Generos: ${estoque.listarGeneros().join(", ")}`);

console.log("\n--- Jogos de Corrida ---");
for (const jogo of estoque.listarPorGenero("Corrida")) {
    console.log(`${jogo}`);
}

console.log("\n--- Vendas ---");
estoque.venderUnidade("Corrida Extrema");
estoque.venderUnidade("Velocidade Maxima");
estoque.venderUnidade("Jogo Inexistente");
