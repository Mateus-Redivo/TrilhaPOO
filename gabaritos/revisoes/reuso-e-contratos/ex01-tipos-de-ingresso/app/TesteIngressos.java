package app;

import java.util.ArrayList;
import java.util.List;

import model.Ingresso;
import model.Inteira;
import model.Meia;
import model.Vip;

public class TesteIngressos {
    public static void main(String[] args) {
        List<Ingresso> ingressos = new ArrayList<>();
        ingressos.add(new Inteira("O Farol", 30));
        ingressos.add(new Meia("O Farol", 30));
        ingressos.add(new Vip("O Farol", 30));

        double total = 0;
        for (Ingresso ingresso : ingressos) {
            System.out.println(ingresso);
            total = total + ingresso.calcularPreco();
        }
        System.out.println("Total: R$ " + total);
    }
}
