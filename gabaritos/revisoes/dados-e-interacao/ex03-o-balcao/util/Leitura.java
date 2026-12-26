package util;

import java.util.Scanner;

public class Leitura {
    private Leitura() {
    }

    public static String texto(Scanner scanner, String mensagem) {
        String entrada;
        do {
            System.out.print(mensagem);
            entrada = scanner.nextLine().trim();
        } while (entrada.isEmpty());
        return entrada;
    }

    public static int inteiro(Scanner scanner, String mensagem, int min, int max) {
        while (true) {
            System.out.print(mensagem);
            try {
                int numero = Integer.parseInt(scanner.nextLine().trim());
                if (numero >= min && numero <= max) {
                    return numero;
                }
            } catch (NumberFormatException e) {
                // Cai na mensagem abaixo, a mesma do número fora do intervalo
            }
            System.out.println("Digite um numero de " + min + " a " + max + ".");
        }
    }
}
