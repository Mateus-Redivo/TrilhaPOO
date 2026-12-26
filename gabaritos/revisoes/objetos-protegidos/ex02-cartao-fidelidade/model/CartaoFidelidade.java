package model;

import util.Regras;

public class CartaoFidelidade {
    private String titular;
    private int pontos;

    public CartaoFidelidade(String titular) {
        this.titular = "Sem nome";
        setTitular(titular);
    }

    public void setTitular(String titular) {
        if (!Regras.nomeValido(titular)) {
            System.out.println("Erro: nome invalido.");
            return;
        }
        this.titular = titular;
    }

    public void acumular(int pontos) {
        if (!Regras.pontosValidos(pontos)) {
            System.out.println("Erro: pontos invalidos: " + pontos);
            return;
        }
        this.pontos = this.pontos + pontos;
    }

    public boolean resgatar(int pontos) {
        if (!Regras.pontosValidos(pontos) || pontos > this.pontos) {
            System.out.println("Erro: resgate recusado: " + pontos);
            return false;
        }
        this.pontos = this.pontos - pontos;
        return true;
    }

    public String getTitular() {
        return titular;
    }

    public int getPontos() {
        return pontos;
    }

    @Override
    public String toString() {
        return titular + ": " + pontos + " ponto(s)";
    }
}
