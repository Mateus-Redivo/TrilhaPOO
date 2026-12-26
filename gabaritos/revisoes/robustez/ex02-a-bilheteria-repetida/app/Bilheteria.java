package app;

import java.util.ArrayList;
import java.util.List;

import model.Compra;

public class Bilheteria {
    public static void main(String[] args) {
        List<Compra> compras = new ArrayList<>();
        compras.add(new Compra("Ana", 25, 2));
        compras.add(new Compra("Bia", 16, 4));
        compras.add(new Compra("Caio", 70, 1));

        double arrecadado = 0;
        for (Compra compra : compras) {
            compra.imprimir();
            arrecadado = arrecadado + compra.total();
        }
        System.out.println("Arrecadado: R$ " + arrecadado);
    }
}
