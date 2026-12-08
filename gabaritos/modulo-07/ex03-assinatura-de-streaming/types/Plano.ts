export const PLANO = {
    BASICO: "Basico",
    PADRAO: "Padrao",
    PREMIUM: "Premium",
} as const;

export type Plano = (typeof PLANO)[keyof typeof PLANO];
