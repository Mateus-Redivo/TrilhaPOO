import { CentralDeNotificacoes } from "../model/CentralDeNotificacoes.ts";
import { EmailNotificacao } from "../model/EmailNotificacao.ts";
import { PushNotificacao } from "../model/PushNotificacao.ts";
import { SmsNotificacao } from "../model/SmsNotificacao.ts";

const central = new CentralDeNotificacoes();
central.adicionar(new EmailNotificacao("ana@email.com", "Sua fatura chegou."));
central.adicionar(new SmsNotificacao("11999998888", "Seu pedido saiu para entrega."));

console.log("--- Primeiro envio (2 tipos) ---");
central.enviarTodas();

// O tipo novo entra com uma linha aqui e nenhuma na central
central.adicionar(new PushNotificacao("dispositivo-123", "Voce tem uma nova mensagem."));

console.log("\n--- Segundo envio (3 tipos) ---");
central.enviarTodas();
