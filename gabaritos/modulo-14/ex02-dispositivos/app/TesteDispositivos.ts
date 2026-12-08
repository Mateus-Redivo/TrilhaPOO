import { FoneBluetooth } from "../model/FoneBluetooth.ts";
import { SmartTv } from "../model/SmartTv.ts";
import { Smartphone } from "../model/Smartphone.ts";
import type { Carregavel } from "../types/Carregavel.ts";
import type { Conectavel } from "../types/Conectavel.ts";
import { reconectar } from "./reconectar.ts";

const celular = new Smartphone("Galaxy");
const tv = new SmartTv(55);
const fone = new FoneBluetooth("JBL");

// O celular entra nas duas listas: com uma única classe mãe isso não caberia
const conectaveis: Conectavel[] = [celular, tv];
const carregaveis: Carregavel[] = [celular, fone];

for (const aparelho of conectaveis) {
    aparelho.conectar("LabPOO");
}

console.log("\nCarregando por 30 minutos...");
for (const aparelho of carregaveis) {
    aparelho.carregar(30);
    console.log(`${aparelho.nome}: bateria ${aparelho.bateria}%`);
}

console.log("");
reconectar(tv);
celular.conectar("");
fone.carregar(-5);
