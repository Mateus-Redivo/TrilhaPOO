export class Jogador {
    // Valores seguros de partida: se o construtor receber algo inválido, o objeto
    // continua íntegro com estes valores.
    private _apelido: string = "Jogador";
    private _nivel: number = 1;
    private _pontuacao: number = 0;

    // Passa pelos setters: a regra mora num lugar só e vale também no construtor
    constructor(apelido: string, nivel: number) {
        this.apelido = apelido;
        this.nivel = nivel;
    }

    get apelido(): string {
        return this._apelido;
    }

    get nivel(): number {
        return this._nivel;
    }

    get pontuacao(): number {
        return this._pontuacao;
    }

    set apelido(novoApelido: string) {
        if (novoApelido === "") {
            console.log("Apelido invalido: nao pode ser vazio.");
            return;
        }
        if (novoApelido.includes(" ")) {
            console.log("Apelido invalido: nao pode conter espacos.");
            return;
        }
        if (novoApelido.length < 3 || novoApelido.length > 16) {
            console.log("Apelido invalido: deve ter entre 3 e 16 caracteres.");
            return;
        }
        this._apelido = novoApelido;
    }

    set nivel(novoNivel: number) {
        // Number.isInteger também barra NaN, Infinity e decimais
        if (!Number.isInteger(novoNivel) || novoNivel < 1 || novoNivel > 100) {
            console.log("Nivel invalido: deve ser um inteiro entre 1 e 100.");
            return;
        }
        this._nivel = novoNivel;
    }

    ganharPontos(pontos: number): void {
        if (!Number.isInteger(pontos) || pontos <= 0) {
            console.log("Pontos devem ser inteiros positivos.");
            return;
        }
        this._pontuacao += pontos;
    }

    perderPontos(pontos: number): void {
        if (!Number.isInteger(pontos) || pontos <= 0) {
            console.log("Pontos devem ser inteiros positivos.");
            return;
        }
        if (pontos >= this._pontuacao) {
            // Nunca deixa a pontuação ficar negativa: trava em 0
            this._pontuacao = 0;
            console.log(`${this._apelido} perdeu ${pontos} pontos (pontuacao travada em 0).`);
        } else {
            this._pontuacao -= pontos;
            console.log(`${this._apelido} perdeu ${pontos} pontos.`);
        }
    }

    subirNivel(): void {
        if (this._nivel < 100) {
            this._nivel++;
        } else {
            console.log("Nivel maximo (100) ja atingido.");
        }
    }

    toString(): string {
        return `Jogador [apelido=${this._apelido}, nivel=${this._nivel}, pontuacao=${this._pontuacao}]`;
    }
}
