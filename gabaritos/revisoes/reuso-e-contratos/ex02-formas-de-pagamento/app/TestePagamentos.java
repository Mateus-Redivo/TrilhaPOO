package app;

import java.util.ArrayList;
import java.util.List;

import model.Cartao;
import model.Dinheiro;
import model.Estornavel;
import model.Pagamento;
import model.Pix;

public class TestePagamentos {
    public static void main(String[] args) {
        Pagamento cartao = new Cartao(50);
        List<Pagamento> pagamentos = new ArrayList<>();
        pagamentos.add(new Pix());
        pagamentos.add(cartao);
        pagamentos.add(new Dinheiro());

        for (Pagamento pagamento : pagamentos) {
            cobrar(pagamento, 40);
        }
        cobrar(cartao, 40);

        for (Pagamento pagamento : pagamentos) {
            if (pagamento instanceof Estornavel) {
                ((Estornavel) pagamento).estornar(40);
            }
        }
        cobrar(cartao, 40);
    }

    private static void cobrar(Pagamento pagamento, double valor) {
        String resultado = pagamento.pagar(valor) ? "aprovado" : "recusado";
        System.out.println(pagamento.nome() + ": " + resultado);
    }
}
