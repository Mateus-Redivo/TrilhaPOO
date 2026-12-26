import { Agenda } from "../model/Agenda.ts";
import { Agendamento } from "../model/Agendamento.ts";

const agenda = new Agenda();
const sol = new Agendamento("Escola Sol", "10/03", "manha");

console.log(agenda.agendar(sol));
console.log(agenda.agendar(new Agendamento("Escola Mar", "10/03", "tarde")));
console.log(agenda.agendar(new Agendamento("Escola Lua", "10/03", "manha")));
console.log(agenda.agendar(new Agendamento("Escola Lua", "11/03", "manha")));

const copia = new Agendamento("Escola Sol", "10/03", "manha");
console.log(`===: ${sol === copia} | mesmaVaga: ${sol.mesmaVaga(copia)}`);

console.log(`Cancelado: ${agenda.cancelar(copia)}`);
console.log(`Dias ocupados: ${agenda.diasOcupados()}`);
agenda.listar();
