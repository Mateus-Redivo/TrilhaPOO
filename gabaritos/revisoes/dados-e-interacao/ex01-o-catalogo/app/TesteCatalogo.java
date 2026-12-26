package app;

import model.Catalogo;
import model.Filme;

public class TesteCatalogo {
    public static void main(String[] args) {
        Catalogo catalogo = new Catalogo();
        catalogo.adicionar(new Filme("F1", "O Farol", 105));
        catalogo.adicionar(new Filme("F2", "Noite Fria", 98));
        catalogo.adicionar(new Filme("F3", "Mar Aberto", 132));

        boolean entrou = catalogo.adicionar(new Filme("F1", "O Farol (dublado)", 105));
        System.out.println("Repetido entrou: " + entrou + " | total: " + catalogo.quantidade());

        System.out.println("\nMenos de 110 minutos:");
        for (Filme filme : catalogo.maisCurtosQue(110)) {
            System.out.println(filme);
        }

        System.out.println();
        mostrar(catalogo.buscar("F3"));
        mostrar(catalogo.buscar("F9"));
    }

    private static void mostrar(Filme filme) {
        if (filme == null) {
            System.out.println("Filme nao encontrado.");
            return;
        }
        System.out.println(filme);
    }
}
