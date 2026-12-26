export type TipoDeObra = "pintura" | "escultura" | "fotografia";

export interface Obra {
    titulo: string;
    artista: string;
    ano: number;
    tipo: TipoDeObra;
    emExposicao: boolean;
}
