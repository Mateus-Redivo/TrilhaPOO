export class Musica {
    private _titulo: string;
    private _artista: string;
    private _duracaoSegundos: number;

    constructor(titulo: string, artista: string, duracaoSegundos: number) {
        this._titulo = titulo;
        this._artista = artista;
        this._duracaoSegundos = duracaoSegundos;
    }

    get duracaoSegundos(): number {
        return this._duracaoSegundos;
    }

    // static: converte qualquer quantidade de segundos, não só a de uma música
    static formatarDuracao(segundos: number): string {
        const minutos = Math.floor(segundos / 60);
        const resto = segundos % 60;
        return `${String(minutos).padStart(2, "0")}:${String(resto).padStart(2, "0")}`;
    }

    toString(): string {
        return `${this._titulo} (${this._artista}) ${Musica.formatarDuracao(this._duracaoSegundos)}`;
    }
}
