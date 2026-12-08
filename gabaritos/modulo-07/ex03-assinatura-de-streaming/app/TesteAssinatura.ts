import { Assinatura } from "../model/Assinatura.ts";
import { PLANO } from "../types/Plano.ts";

console.log(`${new Assinatura(PLANO.PREMIUM, 39.9, 14)}`);
console.log(`${new Assinatura(PLANO.BASICO)}`);
console.log(`${new Assinatura()}`);
console.log(`${new Assinatura("Vip", 99, 30)}`);
console.log(`Assinaturas criadas: ${Assinatura.totalCriadas}`);
