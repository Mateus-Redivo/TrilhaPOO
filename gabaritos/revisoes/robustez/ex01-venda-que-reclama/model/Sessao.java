package model;

import exception.LotacaoException;

public class Sessao {
    private int livres;

    public Sessao(int livres) {
        this.livres = livres;
    }

    public void vender(int quantidade) throws LotacaoException {
        if (quantidade <= 0) {
            throw new IllegalArgumentException("Quantidade deve ser positiva.");
        }
        if (quantidade > livres) {
            throw new LotacaoException(quantidade, livres);
        }
        livres = livres - quantidade;
    }

    public int getLivres() {
        return livres;
    }
}
