# Módulo 18 — Projeto integrador

Os módulos anteriores foram treino. Agora é o jogo: você vai projetar e construir um sistema completo, do zero, aplicando o que aprendeu. Este é o trabalho final da disciplina.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Partir de um domínio livre e chegar a um modelo de classes coerente
- [ ] Decidir onde cabe herança, onde cabe interface e onde não cabe nenhuma
- [ ] Distribuir responsabilidades entre `types`, `model`, `util`, `exception` e `app`
- [ ] Justificar cada decisão de projeto
- [ ] Entregar um sistema que funciona **e** que outra pessoa consegue ler

## Pré-requisitos

Todos os módulos, do [00](../modulo-00-preparacao/) ao [17](../modulo-17-estudo-de-caso-banco/), com os exercícios feitos. Este módulo não ensina conteúdo novo: ele cobra o que já foi ensinado.

## O desafio

Construa um sistema de terminal para gerenciar um domínio à sua escolha. Sugestões (ou proponha o seu ao professor):

- Locadora de veículos ou de jogos
- Clínica veterinária
- Oficina mecânica
- Lanchonete com entregas
- Biblioteca ou livraria
- Loja de eletrônicos

O domínio é livre; os requisitos técnicos, não.

## Requisitos obrigatórios

Marque cada linha antes de entregar.

| Feito | # | Requisito | Módulo |
| --- | --- | --- | --- |
| [ ] | 1 | Pelo menos 4 classes de domínio na pasta `model/` | 03 |
| [ ] | 2 | Estado protegido (`private` ou `readonly`), com validação nos `set` ou no construtor | 05, 06 |
| [ ] | 3 | Menu interativo com `readline` e CRUD de pelo menos uma entidade (array ou `Map`) | 08, 09 |
| [ ] | 4 | Uma hierarquia com classe abstrata e pelo menos 2 filhas concretas | 11, 13 |
| [ ] | 5 | Pelo menos um uso real de polimorfismo | 12, 14 |
| [ ] | 6 | Pelo menos 1 interface cumprida por classes de hierarquias diferentes | 14 |
| [ ] | 7 | Pelo menos 1 erro próprio na pasta `exception/`, lançado e tratado | 15 |
| [ ] | 8 | Pastas organizadas: `types`, `model`, `app`, `util` e `exception`, conforme a necessidade | todos |
| [ ] | 9 | Nenhum código duplicado evidente (aplique o módulo 16 antes de entregar) | 16 |

Sobre o requisito 5: "uso real" significa que o polimorfismo resolve um problema do seu sistema, como calcular o preço de itens diferentes num mesmo laço, e não um trecho decorativo.

Em todo o projeto: `npx tsc --noEmit` sem erros, sem `any` e sem `@ts-ignore`.

## Um exemplo de escopo: o sistema de estoque

Em [exemplo-referencia/](exemplo-referencia/) há um sistema de estoque com cadastro, busca, movimentação e remoção. Ele mostra o **tamanho** esperado de um projeto: nem trivial, nem gigante.

Ele **não atende a todos os requisitos** da tabela: não tem herança, por exemplo, e há regra de negócio morando no `Main.ts`. Um bom aquecimento é conferir linha por linha quais requisitos ele descumpre e como você os atenderia.

```bash
npx tsc --noEmit
node modulo-18-projeto-integrador/exemplo-referencia/app/Main.ts
```

## Roteiro sugerido

Não comece pelo código.

```mermaid
flowchart TD
    subgraph L1 [" "]
        direction LR
        A["1. Escolher o dominio e escrever<br>em 5 linhas o que o sistema faz"] --> B["2. Modelar: diagrama de classes<br>no papel ou em Mermaid"] --> C["3. Validar o modelo com o professor"]
    end
    subgraph L2 [" "]
        direction LR
        D["4. Implementar o model,<br>classe por classe, testando"] --> E["5. Implementar o menu"] --> F["6. Adicionar erros e validacoes"]
    end
    subgraph L3 [" "]
        direction LR
        G["7. Refatorar: repeticao e nomes"] --> H["8. Testar todos os fluxos e entregar"]
    end
    L1 --> L2 --> L3
```

A fase 2 malfeita é a principal causa de projeto refeito na última semana. Um diagrama de 20 minutos economiza dias.

## Entrega

- Repositório ou pasta com a estrutura de pastas dos módulos.
- Um `README.md` do **seu** projeto com: o que o sistema faz, o diagrama de classes (Mermaid), como executar e onde está cada requisito (por exemplo, "Req. 7: `exception/EstoqueVazioError.ts`, tratado em `app/Main.ts`").
- Data e formato de entrega: definidos em aula.

## Auto-avaliação

- [ ] As 9 linhas da tabela estão marcadas
- [ ] Explico em uma frase por que cada classe existe
- [ ] Meu polimorfismo resolve um problema real
- [ ] Testei todos os caminhos do menu, inclusive digitando besteira em cada campo
- [ ] Uma filha nova na hierarquia não obriga a mudar os laços que a usam
- [ ] Não há bloco copiado com um detalhe trocado
- [ ] O README do projeto diz onde está cada requisito

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Começar pelo código, sem modelar | Faça a fase 2 do roteiro |
| Forçar herança onde não há "é um" | Cliente **tem** endereço: é atributo, não herança |
| Interface cumprida por uma classe só | Requisito marcado no papel, sem ganho |
| Um `Main.ts` gigante com toda a lógica | As pastas existem, mas o modelo não |
| Erro próprio criado e nunca lançado | Ou lançado e engolido num `catch` vazio, que é pior |
| Deixar a refatoração para o fim | Refatore ao terminar cada funcionalidade |

## Avaliação

A correção segue a [rubrica de avaliação](../material-apoio/rubrica-avaliacao.md). Leia antes de começar e use como conferência final. Funcionar é o mínimo; a qualidade do modelo é o que diferencia as notas altas.

---

Anterior: [Módulo 17 — Estudo de caso: banco](../modulo-17-estudo-de-caso-banco/) | Fim da trilha. Parabéns por chegar aqui.
