import { PasseAnual } from "../model/PasseAnual.ts";

const semNome = new PasseAnual("   ");
const lia = new PasseAnual("Lia");

lia.creditar(12);
lia.creditar(NaN);
lia.usar(20);
lia.usar(10);

console.log(`${semNome}`);
console.log(`${lia}`);
