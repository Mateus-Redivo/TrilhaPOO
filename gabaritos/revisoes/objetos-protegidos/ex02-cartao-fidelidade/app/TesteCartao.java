package app;

import model.CartaoFidelidade;

public class TesteCartao {
    public static void main(String[] args) {
        CartaoFidelidade semNome = new CartaoFidelidade("   ");
        CartaoFidelidade lia = new CartaoFidelidade("Lia");

        lia.acumular(120);
        lia.acumular(-50);
        lia.resgatar(200);
        lia.resgatar(100);

        System.out.println(semNome);
        System.out.println(lia);
    }
}
