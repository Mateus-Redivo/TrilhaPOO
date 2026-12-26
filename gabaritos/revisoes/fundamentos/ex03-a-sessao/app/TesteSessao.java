package app;

import model.Filme;
import model.Sala;
import model.Sessao;

public class TesteSessao {
    public static void main(String[] args) {
        Sessao sessao = new Sessao(new Filme("Mar Aberto", 14), new Sala(5), "19h");

        System.out.println(sessao.vender(12, 2));
        System.out.println(sessao.vender(20, 4));
        System.out.println(sessao.vender(30, 2));
        System.out.println(sessao.resumo());
    }
}
