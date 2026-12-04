import { TanqueDeCombustivel } from "../model/TanqueDeCombustivel.ts";

// 1. Tanque de 40 litros
const tanque = new TanqueDeCombustivel(40);
console.log(`${tanque}`);

// 2. Abastecer 30: funciona
console.log();
tanque.abastecer(30);
console.log(`${tanque}`);

// 3. Abastecer mais 20: ultrapassaria, recusa e o nível continua em 30
console.log();
tanque.abastecer(20);
console.log(`${tanque}`);

// 4. Consumir 10: funciona
console.log();
tanque.consumir(10);
console.log(`${tanque}`);

// 5. Consumir 50: deixaria negativo, recusa e o nível continua em 20
console.log();
tanque.consumir(50);
console.log(`${tanque}`);

// 6. Valores inválidos
console.log();
tanque.abastecer(-5);
tanque.consumir(0);

// 7. Capacidade inválida no construtor: nasce com 50
console.log();
const tanqueInvalido = new TanqueDeCombustivel(-10);
console.log(`${tanqueInvalido}`);
