import type { Funcionario } from "../model/Funcionario.ts";
import { Gerente } from "../model/Gerente.ts";
import { Vendedor } from "../model/Vendedor.ts";

const ana = new Vendedor("Ana", 3000, "Vendas", 0.05);
const carlos = new Gerente("Carlos", 8000, "Vendas", 6);

console.log("--- Mais de um jeito de chamar ---");
ana.promover("Vendas Premium");
ana.promover();
ana.registrarVenda(4000);
ana.registrarVenda(2500, "Mercado Central");
ana.registrarVenda([3000, 3800]);
carlos.definirMeta(80000);
carlos.definirMeta(200000, 3);
carlos.definirMeta();

console.log("\n--- Folha de pagamento ---");
const funcionarios: Funcionario[] = [ana, carlos];
let total = 0;
for (const funcionario of funcionarios) {
    // salario() e bonus() são os do objeto real, decididos em cada volta
    const salario = funcionario.salario();
    const bonus = funcionario.bonus();
    total += salario + bonus;
    funcionario.exibirInfo();
    console.log(`  salario: R$ ${salario.toFixed(2)} | bonus: R$ ${bonus.toFixed(2)}`);
}
console.log(`\nCusto total: R$ ${total.toFixed(2)}`);
