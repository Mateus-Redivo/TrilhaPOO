// CÓDIGO INICIAL. A sua missão está em EXERCICIO-03-eliminando-a-escada-de-if.md.
// A mesma escada aparece duas vezes. Quem acrescentar uma forma e esquecer
// uma delas terá um programa que roda e mente.
const tipos = ["circulo", "quadrado", "circulo"];
const medidas = [3, 4, 5]; // Raio ou lado, conforme o tipo

for (const [i, tipo] of tipos.entries()) {
    const medida = medidas[i] ?? 0;

    let area;
    if (tipo === "circulo") {
        area = Math.PI * medida * medida;
    } else if (tipo === "quadrado") {
        area = medida * medida;
    } else {
        area = 0;
    }

    let perimetro;
    if (tipo === "circulo") {
        perimetro = 2 * Math.PI * medida;
    } else if (tipo === "quadrado") {
        perimetro = 4 * medida;
    } else {
        perimetro = 0;
    }

    console.log(`${tipo}: area=${area.toFixed(2)}, perimetro=${perimetro.toFixed(2)}`);
}
