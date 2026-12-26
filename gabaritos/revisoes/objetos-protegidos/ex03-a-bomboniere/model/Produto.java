package model;

import util.Validacoes;

public class Produto {
    private static final double PRECO_MINIMO = 1.0;

    private String nome;
    private double preco;
    private int estoque;

    public Produto(String nome, double preco) {
        this(nome, preco, 0);
    }

    public Produto(String nome, double preco, int estoque) {
        this.nome = nome;
        this.preco = PRECO_MINIMO;
        if (Validacoes.precoValido(preco)) {
            this.preco = preco;
        } else {
            System.out.println("Erro: preco invalido para " + nome + ".");
        }
        if (Validacoes.quantidadeValida(estoque)) {
            this.estoque = estoque;
        }
    }

    public boolean repor(int quantidade) {
        if (!Validacoes.quantidadeValida(quantidade)) {
            return false;
        }
        estoque = estoque + quantidade;
        return true;
    }

    public boolean retirar(int quantidade) {
        if (!Validacoes.quantidadeValida(quantidade) || quantidade > estoque) {
            return false;
        }
        estoque = estoque - quantidade;
        return true;
    }

    public String getNome() {
        return nome;
    }

    public double getPreco() {
        return preco;
    }

    public int getEstoque() {
        return estoque;
    }
}
