import { ContaComHash } from "../model/ContaComHash.ts";
import { ContaComPrivate } from "../model/ContaComPrivate.ts";

console.log("--- private: o tsc recusa a forma direta, mas os colchetes passam ---");
const a = new ContaComPrivate(100);

// a._saldo = -999;   // descomente: o tsc recusa (TS2341), e é isso que protege
a["_saldo"] = -999;   // Colchetes: o tsc aceita (é uma brecha da linguagem) e o node executa
console.log(`Saldo da conta com private: ${a.saldo}`);

console.log("\n--- #: o proprio JavaScript esconde o campo ---");
const b = new ContaComHash(100);

// b.#saldo = -999;   // descomente: o tsc recusa (TS18013) e o node nem inicia (SyntaxError)
console.log(`Saldo da conta com #: ${b.saldo}`);
console.log(`Campos visiveis por fora: ${JSON.stringify(Object.keys(b))}`);
console.log(`Campos visiveis na conta com private: ${JSON.stringify(Object.keys(a))}`);
console.log(b);
