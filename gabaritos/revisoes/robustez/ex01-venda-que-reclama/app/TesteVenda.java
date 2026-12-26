package app;

import exception.LotacaoException;
import model.Sessao;

public class TesteVenda {
    public static void main(String[] args) {
        Sessao sessao = new Sessao(5);
        tentar(sessao, 3);
        tentar(sessao, 4);
        tentar(sessao, 0);
        tentar(sessao, 2);
    }

    private static void tentar(Sessao sessao, int quantidade) {
        try {
            sessao.vender(quantidade);
            System.out.println("Vendidos: " + quantidade);
        } catch (LotacaoException e) {
            System.out.println("Lotacao: " + e.getMessage() + " Ofereca " + e.getRestantes() + ".");
        } catch (IllegalArgumentException e) {
            System.out.println("Pedido invalido: " + e.getMessage());
        } finally {
            System.out.println("Livres: " + sessao.getLivres());
        }
    }
}
