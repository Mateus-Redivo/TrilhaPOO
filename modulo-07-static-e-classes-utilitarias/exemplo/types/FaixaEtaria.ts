// Um conjunto fechado de valores: o objeto existe na execução, o tipo só para o tsc.
// "as const" congela os valores para o tsc: CRIANCA é do tipo "crianca", não string.
export const FAIXA_ETARIA = {
    CRIANCA: "crianca",
    ADOLESCENTE: "adolescente",
    ADULTO: "adulto",
} as const;

// União dos valores do objeto: "crianca" | "adolescente" | "adulto"
export type FaixaEtaria = (typeof FAIXA_ETARIA)[keyof typeof FAIXA_ETARIA];
