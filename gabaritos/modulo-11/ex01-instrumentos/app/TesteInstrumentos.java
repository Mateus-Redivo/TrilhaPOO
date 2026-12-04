package app;

import java.util.ArrayList;
import java.util.List;

import model.Bateria;
import model.Instrumento;
import model.Violao;

public class TesteInstrumentos {

    public static void main(String[] args) {
        Violao violao = new Violao("Violao classico");
        Bateria bateria = new Bateria("Bateria acustica");

        violao.afinar();   // Sobrecarga, resolvida em compilação (afinar() sem parâmetro)
        violao.afinar(5);  // Sobrecarga, resolvida em compilação (afinar(int) com parâmetro)

        violao.tocar();    // Sobrescrita, resolvida em execução (versão de Violao)
        bateria.tocar();   // Sobrescrita, resolvida em execução (versão de Bateria)

        System.out.println("\n--- Lista polimorfica ---");
        List<Instrumento> instrumentos = new ArrayList<>();
        instrumentos.add(violao);
        instrumentos.add(bateria);

        for (Instrumento instrumento : instrumentos) {
            instrumento.tocar();
        }
    }
}
