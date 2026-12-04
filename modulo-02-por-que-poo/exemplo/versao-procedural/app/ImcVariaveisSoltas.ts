// ETAPA 1 do estilo procedural: variáveis soltas.
// Para UMA pessoa isso funciona. Repare no que acontece com TRÊS.

const nome1 = "Ana";
const peso1 = 62.0;
const altura1 = 1.65;
const imc1 = peso1 / (altura1 * altura1);

const nome2 = "Bruno";
const peso2 = 98.5;
const altura2 = 1.78;
const imc2 = peso2 / (altura2 * altura2);

const nome3 = "Carla";
const peso3 = 45.0;
const altura3 = 1.62;
const imc3 = peso3 / (altura3 * altura3);

console.log("=== Calculadora de IMC (variaveis soltas) ===");
console.log(`${nome1}: IMC ${imc1.toFixed(2)}`);
console.log(`${nome2}: IMC ${imc2.toFixed(2)}`);
console.log(`${nome3}: IMC ${imc3.toFixed(2)}`);

// Para 3 pessoas já são 12 variáveis e a mesma conta copiada 3 vezes.
// Para 30 pessoas seriam 120 variáveis. Além disso, não existe como
// escrever UMA função que sirva para todas: ela não sabe "de quem" é o dado.
