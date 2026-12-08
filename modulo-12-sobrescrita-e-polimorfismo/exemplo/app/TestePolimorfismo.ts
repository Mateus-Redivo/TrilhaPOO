import { Carro } from "../model/Carro.ts";
import { Moto } from "../model/Moto.ts";
import { Veiculo } from "../model/Veiculo.ts";

const veiculos: Veiculo[] = [new Carro("Corolla"), new Moto("CG"), new Veiculo("Carroca")];

console.log("=== Uma linha, tres comportamentos ===");
for (const veiculo of veiculos) {
    // O tipo da variável é sempre Veiculo: quem decide é o objeto criado no new
    veiculo.acelerar(10);
}

console.log("\n=== O que e herdado vale para todos ===");
for (const veiculo of veiculos) {
    veiculo.buzinar(2);
}

console.log("\n=== Quando so um tipo sabe fazer ===");
for (const veiculo of veiculos) {
    // Dentro do if o tsc já trata a variável como Moto
    if (veiculo instanceof Moto) {
        veiculo.empinar();
    }
}
