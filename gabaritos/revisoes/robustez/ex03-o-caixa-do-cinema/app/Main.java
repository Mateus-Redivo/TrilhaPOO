package app;

import java.util.Scanner;

import exception.LotacaoException;
import exception.SessaoNaoEncontradaException;
import model.Cinema;
import model.Sessao;

public class Main {
    private static final Scanner scanner = new Scanner(System.in);
    private static final Cinema cinema = new Cinema();

    public static void main(String[] args) {
        cinema.adicionar(new Sessao(1, "O Farol", 3));
        cinema.adicionar(new Sessao(2, "Mar Aberto", 10));

        int opcao;
        do {
            opcao = lerInteiro("\n1 - Vender | 2 - Listar | 0 - Sair: ");
            executar(opcao);
        } while (opcao != 0);
    }

    private static void executar(int opcao) {
        switch (opcao) {
            case 1:
                vender();
                break;
            case 2:
                listar();
                break;
            case 0:
                System.out.println("Ate mais.");
                break;
            default:
                System.out.println("Opcao invalida.");
                break;
        }
    }

    private static void vender() {
        int numero = lerInteiro("Sessao: ");
        int quantidade = lerInteiro("Quantidade: ");
        if (quantidade <= 0) {
            System.out.println("A quantidade deve ser positiva.");
            return;
        }
        try {
            cinema.vender(numero, quantidade);
            System.out.println("Venda feita.");
        } catch (SessaoNaoEncontradaException e) {
            System.out.println(e.getMessage());
        } catch (LotacaoException e) {
            System.out.println("Lotacao: " + e.getMessage());
        }
    }

    private static void listar() {
        for (Sessao sessao : cinema.getSessoes()) {
            System.out.println(sessao);
        }
    }

    private static int lerInteiro(String mensagem) {
        while (true) {
            System.out.print(mensagem);
            try {
                return Integer.parseInt(scanner.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Digite um numero inteiro.");
            }
        }
    }
}
