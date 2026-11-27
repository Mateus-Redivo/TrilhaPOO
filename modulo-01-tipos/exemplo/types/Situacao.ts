// Um tipo de "valores permitidos" (união literal): uma variável deste tipo
// só aceita uma destas três palavras. Qualquer outra é erro no tsc.
export type Situacao = "aprovado" | "recuperacao" | "reprovado";
