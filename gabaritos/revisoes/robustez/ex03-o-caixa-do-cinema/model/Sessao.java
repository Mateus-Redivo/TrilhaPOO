package model;

import exception.LotacaoException;

public class Sessao {
    private int numero;
    private String filme;
    private int livres;

    public Sessao(int numero, String filme, int livres) {
        this.numero = numero;
        this.filme = filme;
        this.livres = livres;
    }

    public void vender(int quantidade) throws LotacaoException {
        if (quantidade > livres) {
            throw new LotacaoException(livres);
        }
        livres = livres - quantidade;
    }

    public int getNumero() {
        return numero;
    }

    @Override
    public String toString() {
        return numero + ") " + filme + " (" + livres + " livres)";
    }
}
