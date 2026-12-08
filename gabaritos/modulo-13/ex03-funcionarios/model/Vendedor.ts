import { Funcionario } from "./Funcionario.ts";

export class Vendedor extends Funcionario {
    private _vendas = 0;
    readonly comissao: number;

    constructor(nome: string, salarioBase: number, departamento: string, comissao: number) {
        super(nome, salarioBase, departamento);
        this.comissao = comissao;
    }

    override get cargo(): string {
        return "Vendedor";
    }

    override salario(): number {
        return this.salarioBase + this._vendas * this.comissao;
    }

    override bonus(): number {
        return this._vendas > 10000 ? this._vendas * 0.1 : 0;
    }

    registrarVenda(valor: number, cliente?: string): void;
    registrarVenda(valores: number[]): void;
    registrarVenda(valores: number | number[], cliente?: string): void {
        if (Array.isArray(valores)) {
            for (const valor of valores) {
                this.registrarVenda(valor);
            }
            return;
        }
        this._vendas += valores;
        const para = cliente === undefined ? "" : ` para ${cliente}`;
        console.log(`Venda de R$ ${valores.toFixed(2)}${para}`);
    }
}
