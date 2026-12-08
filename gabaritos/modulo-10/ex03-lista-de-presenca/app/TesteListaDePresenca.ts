import { Aluno } from "../model/Aluno.ts";
import { ListaDePresenca } from "../model/ListaDePresenca.ts";

const lista = new ListaDePresenca();
lista.registrar(new Aluno("001", "Ana"));
lista.registrar(new Aluno("002", "Bruno"));
lista.registrar(new Aluno("003", "Carla"));
lista.registrar(new Aluno("001", "Ana"));

const comRepeticao = [
    new Aluno("001", "Ana"),
    new Aluno("002", "Bruno"),
    new Aluno("001", "Ana"),
    new Aluno("003", "Carla"),
    new Aluno("002", "Bruno"),
];
const unicos = ListaDePresenca.removerDuplicatas(comRepeticao);

console.log(`\n--- Sem duplicatas (${comRepeticao.length} para ${unicos.length}) ---`);
for (const aluno of unicos) {
    console.log(`${aluno}`);
}
