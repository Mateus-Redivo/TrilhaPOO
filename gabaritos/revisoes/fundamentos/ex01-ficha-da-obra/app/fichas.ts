import type { Obra } from "../types/Obra.ts";

const obras: Obra[] = [
    { titulo: "Rio Manso", artista: "Lucia Prado", ano: 1952, tipo: "pintura", emExposicao: true },
    { titulo: "Maos", artista: "Davi Leal", ano: 1987, tipo: "escultura", emExposicao: false },
    { titulo: "Cais", artista: "Nina Sa", ano: 2004, tipo: "fotografia", emExposicao: true },
];

function descrever(obra: Obra): string {
    const situacao = obra.emExposicao ? "em exposicao" : "guardada";
    return `${obra.titulo}, de ${obra.artista} (${obra.ano}) - ${obra.tipo}, ${situacao}`;
}

function contarExpostas(lista: Obra[]): number {
    let total = 0;
    for (const obra of lista) {
        if (obra.emExposicao) {
            total++;
        }
    }
    return total;
}

for (const obra of obras) {
    console.log(descrever(obra));
}
console.log(`Expostas: ${contarExpostas(obras)}`);
