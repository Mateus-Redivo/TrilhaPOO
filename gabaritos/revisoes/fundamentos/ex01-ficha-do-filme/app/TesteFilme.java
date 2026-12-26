package app;

import model.Filme;

public class TesteFilme {
    public static void main(String[] args) {
        Filme farol = new Filme("O Farol", 105, 12);
        Filme noite = new Filme("Noite Fria", 98, 16);

        farol.exibirFicha();
        noite.exibirFicha();

        System.out.println("14 anos em O Farol: " + farol.podeAssistir(14));
        System.out.println("14 anos em Noite Fria: " + noite.podeAssistir(14));
    }
}
