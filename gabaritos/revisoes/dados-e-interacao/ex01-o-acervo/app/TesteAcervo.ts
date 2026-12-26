import { Acervo } from "../model/Acervo.ts";

const acervo = new Acervo();
acervo.adicionar({ codigo: "P1", titulo: "Rio Manso", ano: 1952 });
acervo.adicionar({ codigo: "E1", titulo: "Maos", ano: 1987 });
acervo.adicionar({ codigo: "F1", titulo: "Cais", ano: 2004 });

const entrou = acervo.adicionar({ codigo: "P1", titulo: "Copia", ano: 2020 });
console.log(`Repetido entrou: ${entrou} | total: ${acervo.quantidade}`);

console.log("\nAnteriores a 2000:");
for (const obra of acervo.anterioresA(2000)) {
    console.log(`${obra.codigo} - ${obra.titulo} (${obra.ano})`);
}

console.log("");
for (const codigo of ["F1", "X9"]) {
    const obra = acervo.buscar(codigo);
    console.log(obra === undefined ? `${codigo}: nao encontrado` : `${codigo}: ${obra.titulo}`);
}
