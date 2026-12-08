// Quando não há constante nem estado para agrupar, uma função exportada basta.
// Não é preciso criar uma classe só para guardar uma função.
export function formatarAltura(altura: number): string {
    return `${altura.toFixed(2)} m`;
}
