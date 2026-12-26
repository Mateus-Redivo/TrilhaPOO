package model;

import java.util.ArrayList;
import java.util.List;

public class Programacao {
    private List<Sessao> sessoes = new ArrayList<>();

    public boolean adicionar(Sessao sessao) {
        if (sessoes.contains(sessao)) {
            return false;
        }
        sessoes.add(sessao);
        return true;
    }

    public void imprimir() {
        for (Sessao sessao : sessoes) {
            System.out.println(sessao + ": R$ " + sessao.preco() + " | quarta R$ " + sessao.precoNaQuarta());
        }
    }
}
