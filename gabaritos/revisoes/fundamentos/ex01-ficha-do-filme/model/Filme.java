package model;

public class Filme {
    String titulo;
    int duracaoMinutos;
    int idadeMinima;

    public Filme(String titulo, int duracaoMinutos, int idadeMinima) {
        this.titulo = titulo;
        this.duracaoMinutos = duracaoMinutos;
        this.idadeMinima = idadeMinima;
    }

    public void exibirFicha() {
        System.out.println(titulo + " (" + duracaoMinutos + " min, " + idadeMinima + " anos)");
    }

    // Responde a pergunta, sem imprimir nada: quem chama decide o que fazer
    public boolean podeAssistir(int idade) {
        return idade >= idadeMinima;
    }
}
