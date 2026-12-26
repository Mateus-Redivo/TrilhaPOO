package app;

import model.Programacao;
import model.Sessao2D;
import model.Sessao3D;
import model.SessaoEstreia;

public class TesteProgramacao {
    public static void main(String[] args) {
        Programacao programacao = new Programacao();
        programacao.adicionar(new Sessao2D("O Farol", "15h"));
        programacao.adicionar(new Sessao3D("Mar Aberto", "18h"));
        programacao.adicionar(new SessaoEstreia("Noite Fria", "21h"));

        boolean entrou = programacao.adicionar(new Sessao3D("O Farol", "15h"));
        System.out.println("Repetida entrou: " + entrou);
        programacao.imprimir();
    }
}
