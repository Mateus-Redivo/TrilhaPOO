package model;

import java.util.ArrayList;
import java.util.List;

public class Catalogo {
    private List<Filme> filmes = new ArrayList<>();

    public boolean adicionar(Filme filme) {
        if (filmes.contains(filme)) {
            return false;
        }
        filmes.add(filme);
        return true;
    }

    public Filme buscar(String codigo) {
        for (Filme filme : filmes) {
            if (filme.getCodigo().equals(codigo)) {
                return filme;
            }
        }
        return null;
    }

    public List<Filme> maisCurtosQue(int minutos) {
        List<Filme> resultado = new ArrayList<>();
        for (Filme filme : filmes) {
            if (filme.getDuracao() < minutos) {
                resultado.add(filme);
            }
        }
        return resultado;
    }

    public int quantidade() {
        return filmes.size();
    }
}
