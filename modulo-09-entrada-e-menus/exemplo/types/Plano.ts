export const PLANO = {
    BASICO: "Basico",
    PREMIUM: "Premium",
} as const;

export type Plano = (typeof PLANO)[keyof typeof PLANO];
