export abstract class Funcionario {
    readonly nome: string;
    protected readonly salarioBase: number;
    private _departamento: string;

    constructor(nome: string, salarioBase: number, departamento: string) {
        this.nome = nome;
        this.salarioBase = salarioBase;
        this._departamento = departamento;
    }

    get departamento(): string {
        return this._departamento;
    }

    abstract get cargo(): string;
    abstract salario(): number;
    abstract bonus(): number;

    // Um corpo só atende "promover()" e "promover(departamento)"
    promover(novoDepartamento?: string): void {
        if (novoDepartamento === undefined) {
            console.log(`${this.nome} foi promovido(a) no mesmo departamento: ${this._departamento}`);
            return;
        }
        this._departamento = novoDepartamento;
        console.log(`${this.nome} foi promovido(a) para o departamento: ${novoDepartamento}`);
    }

    exibirInfo(): void {
        console.log(`${this.nome} | ${this.cargo} | ${this._departamento}`);
    }
}
