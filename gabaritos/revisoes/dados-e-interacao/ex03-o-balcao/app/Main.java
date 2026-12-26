package app;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

import model.Sessao;
import util.Leitura;

public class Main {
    private static final List<Sessao> sessoes = new ArrayList<>();
    private static final Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        int opcao;
        do {
            System.out.println("\n1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair");
            opcao = Leitura.inteiro(scanner, "Opcao: ", 0, 3);
            switch (opcao) {
                case 1:
                    cadastrar();
                    break;
                case 2:
                    vender();
                    break;
                case 3:
                    listar();
                    break;
                default:
                    System.out.println("Ate mais.");
                    break;
            }
        } while (opcao != 0);
    }

    private static void cadastrar() {
        String filme = Leitura.texto(scanner, "Filme: ");
        String horario = Leitura.texto(scanner, "Horario: ");
        Sessao nova = new Sessao(filme, horario);
        if (sessoes.contains(nova)) {
            System.out.println("Sessao ja cadastrada.");
            return;
        }
        sessoes.add(nova);
        System.out.println("Sessao cadastrada.");
    }

    private static void vender() {
        if (sessoes.isEmpty()) {
            System.out.println("Nenhuma sessao cadastrada.");
            return;
        }
        listar();
        int numero = Leitura.inteiro(scanner, "Numero da sessao: ", 1, sessoes.size());
        int quantidade = Leitura.inteiro(scanner, "Quantidade: ", 1, 20);
        if (sessoes.get(numero - 1).vender(quantidade)) {
            System.out.println("Venda feita.");
        } else {
            System.out.println("Nao ha lugares suficientes.");
        }
    }

    private static void listar() {
        for (int i = 0; i < sessoes.size(); i++) {
            System.out.println((i + 1) + ") " + sessoes.get(i));
        }
    }
}
