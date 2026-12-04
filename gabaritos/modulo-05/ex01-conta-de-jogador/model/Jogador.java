package model;

public class Jogador {
    private String apelido;
    private int nivel;
    private int pontuacao;

    public Jogador(String apelido, int nivel) {
        // Valores seguros de partida: se um argumento for recusado,
        // o objeto continua íntegro
        this.apelido = "SemApelido";
        this.nivel = 1;
        this.pontuacao = 0;

        // O construtor passa pelos setters: a regra não se repete aqui
        setApelido(apelido);
        setNivel(nivel);
    }

    public void setApelido(String apelido) {
        if (apelido == null || apelido.isEmpty()) {
            System.out.println("Apelido invalido: nao pode ser vazio.");
            return; // Recusa: o atributo não muda
        }
        if (apelido.contains(" ")) {
            System.out.println("Apelido invalido: nao pode conter espacos.");
            return;
        }
        if (apelido.length() < 3 || apelido.length() > 16) {
            System.out.println("Apelido invalido: deve ter entre 3 e 16 caracteres.");
            return;
        }
        this.apelido = apelido;
    }

    public void setNivel(int nivel) {
        if (nivel < 1 || nivel > 100) {
            System.out.println("Nivel invalido: deve estar entre 1 e 100.");
            return;
        }
        this.nivel = nivel;
    }

    public void ganharPontos(int pontos) {
        if (pontos <= 0) {
            System.out.println("Pontos devem ser positivos.");
            return;
        }
        pontuacao += pontos;
    }

    public void perderPontos(int pontos) {
        if (pontos <= 0) {
            System.out.println("Pontos devem ser positivos.");
            return;
        }
        if (pontos >= pontuacao) {
            // Nunca deixa a pontuação ficar negativa: trava em 0
            pontuacao = 0;
            System.out.println(apelido + " perdeu " + pontos + " pontos (pontuacao travada em 0).");
        } else {
            pontuacao -= pontos;
            System.out.println(apelido + " perdeu " + pontos + " pontos.");
        }
    }

    public void subirNivel() {
        if (nivel < 100) {
            nivel++;
        } else {
            System.out.println("Nivel maximo (100) ja atingido.");
        }
    }

    @Override
    public String toString() {
        return "Jogador [apelido=" + apelido + ", nivel=" + nivel + ", pontuacao=" + pontuacao + "]";
    }

    // Getters
    public String getApelido() {
        return apelido;
    }

    public int getNivel() {
        return nivel;
    }

    public int getPontuacao() {
        return pontuacao;
    }
}
