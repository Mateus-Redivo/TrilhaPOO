import { Jogador } from "../model/Jogador.ts";

// Roteiro de ataque: tentamos corromper o objeto de todas as formas.
// Nenhuma tentativa inválida deve alterar o estado do Jogador.

// 1. Jogador válido
const jogador = new Jogador("Shadow", 5);
console.log(`${jogador}`);

// 2. Ataques ao apelido
jogador.apelido = "";
jogador.apelido = "Sha dow";
jogador.apelido = "Sh";

// 3. Ataques ao nível e aos pontos
jogador.nivel = 0;
jogador.nivel = 101;
jogador.nivel = NaN;
jogador.nivel = 3.5;
jogador.ganharPontos(-50);

// 4. Perder mais pontos do que tem
jogador.perderPontos(300);

// 5. Ataque pelo construtor: nasce com os valores seguros
const suspeito = new Jogador("", 500);
console.log(`${suspeito}`);

// 6. O objeto continua íntegro, com os últimos valores VÁLIDOS
console.log(`${jogador}`);
