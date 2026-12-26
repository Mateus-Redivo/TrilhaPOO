package model;

public class Filme {
    String titulo;
    int idadeMinima;

    public Filme(String titulo, int idadeMinima) {
        this.titulo = titulo;
        this.idadeMinima = idadeMinima;
    }

    public boolean podeAssistir(int idade) {
        return idade >= idadeMinima;
    }
}
