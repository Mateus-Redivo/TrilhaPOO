package model;

import java.util.ArrayList;
import java.util.List;

import exception.LotacaoException;
import exception.SessaoNaoEncontradaException;

public class Cinema {
    private List<Sessao> sessoes = new ArrayList<>();

    public void adicionar(Sessao sessao) {
        sessoes.add(sessao);
    }

    public void vender(int numero, int quantidade) throws SessaoNaoEncontradaException, LotacaoException {
        buscar(numero).vender(quantidade);
    }

    private Sessao buscar(int numero) throws SessaoNaoEncontradaException {
        for (Sessao sessao : sessoes) {
            if (sessao.getNumero() == numero) {
                return sessao;
            }
        }
        throw new SessaoNaoEncontradaException(numero);
    }

    public List<Sessao> getSessoes() {
        return new ArrayList<>(sessoes);
    }
}
