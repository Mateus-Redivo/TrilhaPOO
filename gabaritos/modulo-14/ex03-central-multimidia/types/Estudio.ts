import type { Gravavel } from "./Gravavel.ts";
import type { Reproduzivel } from "./Reproduzivel.ts";

// Uma interface pode juntar outras
export interface Estudio extends Reproduzivel, Gravavel {}
