import { Carro } from "../model/Carro.ts";
import { Veiculo } from "../model/Veiculo.ts";

console.log("1. Um veiculo generico:");
const moto = new Veiculo("Yamaha", "MT-07", 2023);
moto.exibirInfo();
moto.acelerar(30);
moto.frear(50);

console.log("\n2. Um carro:");
const carro = new Carro("Toyota", "Corolla", 2024, 4, "Flex");
carro.exibirInfo();

console.log("\n3. Sobrescrito, herdado e novo:");
carro.acelerar(25);
carro.frear(10);
carro.fazerBarulho();
carro.tocarBuzina();

console.log("\n4. Um Carro guardado como Veiculo:");
const veiculo: Veiculo = new Carro("Honda", "Civic", 2023, 4, "Gasolina");
veiculo.acelerar(40);

console.log("\n5. Perguntando ao objeto:");
console.log(`carro instanceof Carro   -> ${carro instanceof Carro}`);
console.log(`carro instanceof Veiculo -> ${carro instanceof Veiculo}`);
console.log(`moto instanceof Carro    -> ${moto instanceof Carro}`);
