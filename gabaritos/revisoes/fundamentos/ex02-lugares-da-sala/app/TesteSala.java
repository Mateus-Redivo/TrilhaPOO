package app;

import model.Sala;

public class TesteSala {
    public static void main(String[] args) {
        Sala grande = new Sala(1, 40);
        Sala pequena = new Sala(2, 8);

        System.out.println("Sala 1, vender 35: " + grande.vender(35));
        System.out.println("Sala 1, vender 10: " + grande.vender(10));
        System.out.println("Sala 2, vender 3: " + pequena.vender(3));
        System.out.println("Sala 1, cancelar 5: " + grande.cancelar(5));
        System.out.println("Sala 2, cancelar 4: " + pequena.cancelar(4));

        System.out.println("Livres na sala 1: " + grande.lugaresLivres());
        System.out.println("Livres na sala 2: " + pequena.lugaresLivres());
    }
}
