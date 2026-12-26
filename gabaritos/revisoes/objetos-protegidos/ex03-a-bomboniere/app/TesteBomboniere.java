package app;

import model.Caixa;
import model.Produto;

public class TesteBomboniere {
    public static void main(String[] args) {
        Produto pipoca = new Produto("Pipoca", 18.0, 3);
        Produto refri = new Produto("Refrigerante", -5);
        Caixa caixa = new Caixa();

        System.out.println("2 pipocas: " + caixa.vender(pipoca, 2));
        System.out.println("Mais 2 pipocas: " + caixa.vender(pipoca, 2));
        System.out.println("1 refrigerante: " + caixa.vender(refri, 1));
        refri.repor(10);
        System.out.println("4 refrigerantes: " + caixa.vender(refri, 4));

        System.out.println("Total: R$ " + caixa.getTotal());
        System.out.println(pipoca.getNome() + ": " + pipoca.getEstoque());
        System.out.println(refri.getNome() + ": " + refri.getEstoque());
    }
}
