# Exercício 03 — Central de notificações (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | polimorfismo, extensão sem modificar código pronto |

## Objetivo

Provar o ganho do polimorfismo: criar um tipo novo sem mudar uma linha da classe que já o usa.

## Requisitos

### Classe Notificacao (pasta `model/`)

- `readonly destinatario` e `readonly mensagem`.
- `enviar()`: imprime para quem e o quê.

### Classes EmailNotificacao e SmsNotificacao (pasta `model/`)

- Sobrescrevem `enviar()`: chamam `super.enviar()` e acrescentam uma linha sobre o canal.

### Classe CentralDeNotificacoes (pasta `model/`)

- Fila privada de `Notificacao`.
- `adicionar(notificacao)` e `enviarTodas()`.

### Programa TesteCentral (pasta `app/`)

1. Adicione um email e um SMS e envie tudo.

### Parte final

1. Só **depois** de a primeira parte funcionar, crie `PushNotificacao`.
2. Adicione uma à fila e envie de novo, sem tocar na central.

## Estrutura de pastas

```text
minhas-solucoes/modulo-12/ex03/
  model/
    Notificacao.ts
    EmailNotificacao.ts
    SmsNotificacao.ts
    CentralDeNotificacoes.ts
    PushNotificacao.ts
  app/
    TesteCentral.ts
```

## Exemplo de saída

```text
--- Primeiro envio (2 tipos) ---
Enviando para ana@email.com: Sua fatura chegou.
  (via email, com assunto formatado)
Enviando para 11999998888: Seu pedido saiu para entrega.
  (via SMS, cortada em 160 caracteres)

--- Segundo envio (3 tipos) ---
Enviando para ana@email.com: Sua fatura chegou.
  (via email, com assunto formatado)
Enviando para 11999998888: Seu pedido saiu para entrega.
  (via SMS, cortada em 160 caracteres)
Enviando para dispositivo-123: Voce tem uma nova mensagem.
  (via push, com o icone do aplicativo)
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `CentralDeNotificacoes` não cita o nome de nenhuma filha
- [ ] Criar `PushNotificacao` não exigiu mudar a central

## Dica

Escreva a central pensando só no tipo `Notificacao`.

## Para pensar (traga para a aula)

Se `enviarTodas()` fosse uma escada de `instanceof`, o que precisaria mudar para incluir o push?

---

Gabarito: [gabaritos/modulo-12/ex03-central-de-notificacoes/](../../gabaritos/modulo-12/ex03-central-de-notificacoes/), depois de tentar, não antes.
