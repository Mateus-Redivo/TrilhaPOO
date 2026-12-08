export class Tarefa {
    readonly descricao: string;
    readonly prioridade: number;
    private _concluida: boolean = false;

    constructor(descricao: string, prioridade: number) {
        this.descricao = descricao;
        this.prioridade = prioridade;
    }

    get concluida(): boolean {
        return this._concluida;
    }

    marcarComoConcluida(): void {
        this._concluida = true;
    }

    toString(): string {
        const status = this._concluida ? "[X]" : "[ ]";
        return `${status} ${this.descricao} (prioridade ${this.prioridade})`;
    }
}
