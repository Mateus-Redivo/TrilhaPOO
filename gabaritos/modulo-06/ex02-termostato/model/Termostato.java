package model;

import util.Validacoes;

/**
 * Um objeto com INVARIANTE: uma promessa que vale o tempo todo, não importa
 * a ordem em que os métodos sejam chamados.
 *
 * Os três invariantes desta classe:
 *   1. Toda temperatura fica entre MINIMA_ABSOLUTA e MAXIMA_ABSOLUTA;
 *   2. temperaturaMinima é sempre MENOR que temperaturaMaxima;
 *   3. temperaturaAtual fica sempre entre a mínima e a máxima configuradas.
 */
public class Termostato {

    // Faixa de conforto usada por estaConfortavel(): nada de número solto no meio do código
    private static final int CONFORTO_MINIMO = 18;
    private static final int CONFORTO_MAXIMO = 24;

    /*
     * Valores de partida seguros. Se o construtor receber um trio impossível,
     * o objeto nasce com esta configuração em vez de nascer quebrado.
     * (No módulo 14 aprendemos a alternativa honesta: recusar a criação.)
     */
    private static final int MINIMA_PADRAO = 16;
    private static final int MAXIMA_PADRAO = 28;
    private static final int ATUAL_PADRAO = 22;

    private int temperaturaMinima;
    private int temperaturaMaxima;
    private int temperaturaAtual;

    public Termostato(int minima, int maxima, int atual) {
        // Começa válido; só então tenta aplicar o que veio de fora
        this.temperaturaMinima = MINIMA_PADRAO;
        this.temperaturaMaxima = MAXIMA_PADRAO;
        this.temperaturaAtual = ATUAL_PADRAO;

        /*
         * A ordem importa: a faixa precisa estar de pé antes de posicionar a
         * temperatura atual dentro dela. Por isso o par (mínima, máxima) é
         * validado junto, e não um setter de cada vez -- setTemperaturaMinima(40)
         * seria recusado sozinho, mesmo o trio (40, 50, 45) sendo válido.
         */
        if (Validacoes.dentroDaFaixaAbsoluta(minima)
                && Validacoes.dentroDaFaixaAbsoluta(maxima)
                && Validacoes.faixaValida(minima, maxima)) {
            this.temperaturaMinima = minima;
            this.temperaturaMaxima = maxima;
        } else {
            System.out.println("Erro: faixa invalida no construtor, usando a padrao ("
                    + MINIMA_PADRAO + " a " + MAXIMA_PADRAO + ").");
        }

        if (Validacoes.valorNaFaixa(atual, this.temperaturaMinima, this.temperaturaMaxima)) {
            this.temperaturaAtual = atual;
        } else {
            // Sem valor válido para a atual, o meio da faixa é a escolha menos arbitrária
            this.temperaturaAtual = (this.temperaturaMinima + this.temperaturaMaxima) / 2;
            System.out.println("Erro: temperatura atual fora da faixa, ajustada para "
                    + this.temperaturaAtual + ".");
        }
    }

    /*
     * O método recebe UM número, mas a regra depende de DOIS: ele pergunta a
     * Validacoes usando o valor novo junto com o valor que o objeto já tem.
     * Guardar o estado é trabalho do objeto; conhecer a regra é da utilitária.
     */
    public void setTemperaturaMinima(int minima) {
        if (!Validacoes.dentroDaFaixaAbsoluta(minima)) {
            return;
        }
        if (!Validacoes.faixaValida(minima, temperaturaMaxima)) {
            System.out.println("Erro: a temperatura minima deve ser menor que a maxima ("
                    + temperaturaMaxima + ").");
            return;
        }
        this.temperaturaMinima = minima;
        // Subir o piso pode ter deixado a temperatura atual para trás
        reposicionarAtual();
    }

    public void setTemperaturaMaxima(int maxima) {
        if (!Validacoes.dentroDaFaixaAbsoluta(maxima)) {
            return;
        }
        if (!Validacoes.faixaValida(temperaturaMinima, maxima)) {
            System.out.println("Erro: a temperatura maxima deve ser maior que a minima ("
                    + temperaturaMinima + ").");
            return;
        }
        this.temperaturaMaxima = maxima;
        reposicionarAtual();
    }

    public void aquecer(int graus) {
        if (graus <= 0) {
            System.out.println("Erro: informe um numero positivo de graus.");
            return;
        }
        int destino = temperaturaAtual + graus;
        if (destino > temperaturaMaxima) {
            System.out.println("Erro: aquecer " + graus + " graus passaria da maxima ("
                    + temperaturaMaxima + ").");
            return;
        }
        temperaturaAtual = destino;
        System.out.println("Aquecido para " + temperaturaAtual + " graus.");
    }

    public void resfriar(int graus) {
        if (graus <= 0) {
            System.out.println("Erro: informe um numero positivo de graus.");
            return;
        }
        int destino = temperaturaAtual - graus;
        if (destino < temperaturaMinima) {
            System.out.println("Erro: resfriar " + graus + " graus ficaria abaixo da minima ("
                    + temperaturaMinima + ").");
            return;
        }
        temperaturaAtual = destino;
        System.out.println("Resfriado para " + temperaturaAtual + " graus.");
    }

    public boolean estaConfortavel() {
        return Validacoes.valorNaFaixa(temperaturaAtual, CONFORTO_MINIMO, CONFORTO_MAXIMO);
    }

    /*
     * Mudar a faixa pode deixar a temperatura atual fora dela. Este método é
     * privado de propósito: é uma engrenagem interna, ninguém de fora chama.
     */
    private void reposicionarAtual() {
        if (temperaturaAtual < temperaturaMinima) {
            temperaturaAtual = temperaturaMinima;
            System.out.println("Aviso: temperatura atual ajustada para a nova minima ("
                    + temperaturaMinima + ").");
        } else if (temperaturaAtual > temperaturaMaxima) {
            temperaturaAtual = temperaturaMaxima;
            System.out.println("Aviso: temperatura atual ajustada para a nova maxima ("
                    + temperaturaMaxima + ").");
        }
    }

    public int getTemperaturaMinima() {
        return temperaturaMinima;
    }

    public int getTemperaturaMaxima() {
        return temperaturaMaxima;
    }

    public int getTemperaturaAtual() {
        return temperaturaAtual;
    }

    @Override
    public String toString() {
        return "Termostato [minima=" + temperaturaMinima
                + ", maxima=" + temperaturaMaxima
                + ", atual=" + temperaturaAtual
                + ", confortavel=" + estaConfortavel() + "]";
    }
}
