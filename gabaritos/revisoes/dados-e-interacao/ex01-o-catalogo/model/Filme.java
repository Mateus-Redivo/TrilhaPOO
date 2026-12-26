package model;

import java.util.Objects;

public class Filme {
    private String codigo;
    private String titulo;
    private int duracao;

    public Filme(String codigo, String titulo, int duracao) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.duracao = duracao;
    }

    public String getCodigo() {
        return codigo;
    }

    public String getTitulo() {
        return titulo;
    }

    public int getDuracao() {
        return duracao;
    }

    // Dois filmes são o mesmo quando têm o mesmo código, mesmo com títulos diferentes
    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        Filme outro = (Filme) o;
        return Objects.equals(codigo, outro.codigo);
    }

    @Override
    public int hashCode() {
        return Objects.hash(codigo);
    }

    @Override
    public String toString() {
        return codigo + " - " + titulo + " (" + duracao + " min)";
    }
}
