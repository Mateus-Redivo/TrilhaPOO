package model;

// Interface, e não classe abstrata: CaixaDeSom não compartilha campos nem
// código pronto com nenhuma outra classe deste exercício, só precisa
// garantir que sabe tocar/pausar. Não existe "parentesco natural" aqui.
public class CaixaDeSom implements Reproduzivel {
    private String nome;

    public CaixaDeSom(String nome) {
        this.nome = nome;
    }

    @Override
    public void tocar() {
        System.out.println(nome + " tocando (volume maximo suportado: " + VOLUME_MAXIMO + ")");
    }

    @Override
    public void pausar() {
        System.out.println(nome + " pausada.");
    }
}
