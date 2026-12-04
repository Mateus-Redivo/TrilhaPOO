package app;

import model.Termostato;

/**
 * Roteiro de ataque do enunciado. A ideia não é ver o programa funcionar:
 * é tentar quebrar o objeto de todas as formas e ver que ele resiste.
 */
public class TesteTermostato {

    public static void main(String[] args) {

        System.out.println("=== 1. Termostato valido ===");
        Termostato sala = new Termostato(16, 28, 22);
        System.out.println(sala);

        System.out.println("\n=== 2 e 3. Faixa invadindo a si mesma ===");
        sala.setTemperaturaMinima(30);   // Invadiria a máxima (28)
        sala.setTemperaturaMaxima(10);   // Invadiria a mínima (16)

        System.out.println("\n=== 4. Fora da faixa absoluta do aparelho ===");
        sala.setTemperaturaMinima(-80);

        System.out.println("\n=== 5. Aquecendo ===");
        sala.aquecer(3);    // 22 -> 25, dentro da máxima
        sala.aquecer(50);   // Passaria de 28: recusado

        System.out.println("\n=== 6. Resfriando demais ===");
        sala.resfriar(20);  // Ficaria abaixo de 16: recusado

        System.out.println("\n=== 7. Aquecer com numero negativo ===");
        sala.aquecer(-5);   // Resfriar disfarçado: recusado

        System.out.println("\n=== 8. Construtor com trio impossivel ===");
        Termostato quebrado = new Termostato(40, 10, 100);
        System.out.println(quebrado);

        System.out.println("\n=== 9. Conferindo os invariantes ===");
        conferirInvariantes(sala);
        conferirInvariantes(quebrado);
    }

    /*
     * Um teste de verdade não olha só a saída na tela: ele afirma as regras.
     * Se algum invariante cair, este método denuncia.
     */
    private static void conferirInvariantes(Termostato t) {
        boolean regra1 = t.getTemperaturaMinima() >= -50 && t.getTemperaturaMaxima() <= 60;
        boolean regra2 = t.getTemperaturaMinima() < t.getTemperaturaMaxima();
        boolean regra3 = t.getTemperaturaAtual() >= t.getTemperaturaMinima()
                && t.getTemperaturaAtual() <= t.getTemperaturaMaxima();

        System.out.println(t);
        System.out.println("  faixa absoluta respeitada: " + regra1);
        System.out.println("  minima < maxima:           " + regra2);
        System.out.println("  atual dentro da faixa:     " + regra3);
        System.out.println("  OBJETO INTEGRO: " + (regra1 && regra2 && regra3));
    }
}
