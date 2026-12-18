# ARA 1713 · Planejador de Competição de Powerlifting

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1713](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1713" width="96" align="left">

**Seus cartões de tentativa da plataforma, decididos antes de subir
nela — abertura, segunda e terceira de agachamento, supino e
levantamento terra, calculados localmente.**

O ARA 1713 transforma as máximas de treino de um atleta no plano do
dia da competição: informe peso corporal, sexo, estratégia de
tentativas, uma meta de total opcional e a máxima de treino de cada
levantamento, e ele devolve o cartão completo de tentativas em
passos legais de 2,5 kg, as anilhas para carregar por lado, a
progressão de aquecimento, os totais piso / seguro / planejado, o
índice DOTS, a categoria de peso IPF com sua margem, a checagem da
meta e alertas de risco. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página dos cartões de tentativa da plataforma](assets/print.png)

## O que ele faz

- **Seleção de tentativas por estratégia** — conservadora
  (90 / 95,5 / 99%), equilibrada (91,5 / 97 / 101,5%) ou agressiva
  (93 / 98,5 / 103,5%) de cada máxima de treino, ajustada por uma
  nota de confiança de 1 a 5, arredondada para passos legais de
  2,5 kg e sempre crescente em pelo menos 2,5 kg. É possível fixar
  uma abertura personalizada por levantamento.
- **Anilhas por lado** — carregamento a partir de uma barra de 20 kg
  (ou 15 kg) com anilhas padrão (25 até 0,5 kg), para o cartão
  servir também como tabela de carga para quem monta a barra.
- **Progressão de aquecimento** — barra ×5 até 90% da abertura, em
  passos de 2,5 kg, sempre abaixo da abertura.
- **Totais e DOTS** — piso (todas as aberturas), seguro (todas as
  segundas) e planejado (todas as terceiras), cada um com seu DOTS,
  além do total planejado como múltiplo do peso corporal.
- **Categoria de peso IPF** — a categoria em que o peso corporal se
  encaixa e quantos quilos restam abaixo do limite.
- **Checagem da meta** — dada uma meta de total, o terra necessário
  na terceira tentativa e se o cartão cobre, estica ou não alcança.
- **Alertas de risco e notas do treinador** — abertura pesada,
  abertura acima da melhor marca recente, saltos acima de 8%,
  terceiras de alcance, quilos deixados na plataforma, margem de
  categoria mínima.
- **Página trilíngue da plataforma** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói são os três cartões
  de tentativa em neon rosa sobre vidro escuro.

![Escada de tentativas por levantamento, gerada pelo agente](assets/grafico.svg)

## Exemplo real (demonstração determinística)

```console
$ ./bin/ara1713 demo
ARA 1713 Powerlifting Meet Planner — demo (fictional lifter) (2026-12-18)
Maya Ribeiro (fictional) · 68.4 kg · class 69 (0.6 kg under the limit) · balanced card · 20 kg bar

Platform attempt cards (kg · % of training max · plates per side):
  Squat — training max 172.5 kg, recent best 165 kg
    1 opener  157.5 kg    91.3%         plates/side: 25 + 25 + 15 + 2.5 + 1.25
    2 second  167.5 kg    97.1%  (+10)  plates/side: 25 + 25 + 20 + 2.5 + 1.25
    3 third     175 kg  101.45%  (+7.5)  plates/side: 25 + 25 + 25 + 2.5
    warm-up: 20×5 · 70×5 · 95×3 · 112.5×2 · 130×1 · 142.5×1
  Bench press — training max 92.5 kg, recent best 87.5 kg
    1 opener     85 kg   91.89%         plates/side: 25 + 5 + 2.5
    2 second     90 kg   97.3%  (+5)  plates/side: 25 + 10
    3 third      95 kg  102.7%  (+5)  plates/side: 25 + 10 + 2.5
  Deadlift — training max 202.5 kg, recent best 195 kg
    1 opener    185 kg   91.36%         plates/side: 25 + 25 + 25 + 5 + 2.5
    2 second  197.5 kg   97.53%  (+12.5)  plates/side: 25 + 25 + 25 + 10 + 2.5 + 1.25
    3 third     205 kg  101.23%  (+7.5)  plates/side: 25 + 25 + 25 + 15 + 2.5

Totals: floor (openers) 427.5 kg / DOTS 438 · secure (seconds) 455 kg / DOTS 466.18 · planned (thirds) 475 kg / DOTS 486.67 (6.94× bodyweight)
Goal 470 kg: gap +5 kg, needs a 200 kg deadlift third — covered
Flags: none
Recommendations: goal-covered-by-card
```

Planeje sua própria competição a partir de um JSON (veja
`exemplo/meet.json`):

```console
$ ./bin/ara1713 plan exemplo/meet.json
$ ./bin/ara1713 plan exemplo/meet.json --json
```

A entrada é um objeto de atleta: `bodyweightKg` e `lifts`
(agachamento / supino / terra, cada um uma máxima de treino em kg ou
um objeto com `trainingMaxKg`, `recentBestKg`, `openerKg`,
`confidence`) são obrigatórios; `name`, `sex` (`male`/`female`),
`strategy` (`conservative`/`balanced`/`aggressive`), `goalTotalKg`
e `barKg` (20 ou 15) são opcionais.

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Zero
dependências, nada para instalar.

```console
$ ./bin/ara1713 demo          # demonstração offline, atleta fictícia
$ ./bin/ara1713 serve         # página da plataforma em http://127.0.0.1:17130/
$ ./bin/ara1713 grafico       # regenera assets/grafico.svg
$ make check                  # testes + diff do gráfico determinístico + demo + exemplo
```

## API (só local, 127.0.0.1:17130)

| Rota | O quê |
|---|---|
| `GET /` | Página trilíngue dos cartões de tentativa (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1713","porta":17130}` |
| `GET /api/demo` | O plano fictício de demonstração em JSON |
| `POST /api/plan` | Planeja uma competição a partir do JSON do atleta |

O servidor escuta só em `127.0.0.1:17130` — nada sai da sua máquina.

## Testes

```console
$ node --test tests/*.test.ts
```

19 testes: cartão e totais exatos da demonstração, passos legais de
2,5 kg e tentativas monotônicas nas três estratégias, anilhas que
somam de volta à carga, faixas de DOTS e trava de peso corporal,
categorias IPF, progressão de aquecimento, alertas de risco,
status da meta, validação, contrato da API HTTP e cobertura
trilíngue (chaves idênticas nos dicionários EN/PT/ES, seletor +
`localStorage` + inglês padrão no HTML servido e os três READMEs se
linkando).

## Privacidade e limites honestos

- Local e privado: sem conta, sem telemetria, sem rede externa;
  seus números nunca saem de `127.0.0.1`.
- A seleção de tentativas é aritmética sobre os números que você
  fornece. Ela **não** substitui treinador, regulamento da federação
  nem orientação médica, e não sabe nada sobre sua prontidão,
  lesões, divisão de equipamento ou as tentativas dos atletas ao
  redor — as decisões do dia continuam sendo suas e do seu
  acompanhante.
- O DOTS usa os coeficientes publicados com o peso corporal travado
  na faixa válida; as categorias seguem a lista da IPF. Outras
  federações diferem — confira a sua antes da pesagem.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
