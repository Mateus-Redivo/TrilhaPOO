import { Bicicleta } from "../model/Bicicleta.ts";
import { Carro } from "../model/Carro.ts";
import type { MeioDeTransporte } from "../model/MeioDeTransporte.ts";

const carro = new Carro("Carro popular", 60);
const bicicleta = new Bicicleta("Bicicleta urbana", 15);

console.log(`Tempo de carro para 60 km: ${carro.tempoDeViagem(60).toFixed(2)} h`);
console.log(`Tempo de bicicleta para 60 km: ${bicicleta.tempoDeViagem(60).toFixed(2)} h`);

console.log("");
const transportes: MeioDeTransporte[] = [carro, bicicleta];
for (const transporte of transportes) {
    transporte.exibirInfo();
    console.log(`Tempo para 100 km: ${transporte.tempoDeViagem(100).toFixed(2)} h`);
}
