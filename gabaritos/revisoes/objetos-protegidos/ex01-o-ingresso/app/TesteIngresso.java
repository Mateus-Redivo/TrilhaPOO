package app;

import model.Ingresso;

public class TesteIngresso {
    public static void main(String[] args) {
        System.out.println(new Ingresso("O Farol"));
        System.out.println(new Ingresso("Noite Fria", 24.0));
        System.out.println(new Ingresso("Mar Aberto", 36.5, "F7"));
    }
}
