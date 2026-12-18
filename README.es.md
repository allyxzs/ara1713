# ARA 1713 · Planificador de Competición de Powerlifting

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1713](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1713" width="96" align="left">

**Tus tarjetas de intento de la plataforma, decididas antes de
subir a ella — apertura, segundo y tercero de sentadilla, press de
banca y peso muerto, calculados localmente.**

El ARA 1713 convierte los máximos de entrenamiento de un levantador
en el plan del día de la competición: indica peso corporal, sexo,
estrategia de intentos, una meta de total opcional y el máximo de
entrenamiento de cada levantamiento, y devuelve la tarjeta completa
de intentos en pasos legales de 2,5 kg, los discos para cargar por
lado, la progresión de calentamiento, los totales piso / seguro /
planificado, el índice DOTS, la categoría de peso IPF con su
margen, el control de la meta y alertas de riesgo. Todo funciona en
tu máquina: sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![Página de tarjetas de intento de la plataforma](assets/print.png)

## Qué hace

- **Selección de intentos por estrategia** — conservadora
  (90 / 95,5 / 99%), equilibrada (91,5 / 97 / 101,5%) o agresiva
  (93 / 98,5 / 103,5%) de cada máximo de entrenamiento, ajustada por
  una nota de confianza de 1 a 5, redondeada a pasos legales de
  2,5 kg y siempre creciente en al menos 2,5 kg. Se puede fijar una
  apertura personalizada por levantamiento.
- **Discos por lado** — carga desde una barra de 20 kg (o 15 kg) con
  discos estándar (25 hasta 0,5 kg), para que la tarjeta sirva
  también como tabla de carga para quien monta la barra.
- **Progresión de calentamiento** — barra ×5 hasta el 90% de la
  apertura, en pasos de 2,5 kg, siempre por debajo de la apertura.
- **Totales y DOTS** — piso (todas las aperturas), seguro (todos los
  segundos) y planificado (todos los terceros), cada uno con su
  DOTS, además del total planificado como múltiplo del peso
  corporal.
- **Categoría de peso IPF** — la categoría en la que encaja el peso
  corporal y cuántos kilos quedan por debajo del límite.
- **Control de la meta** — dada una meta de total, el peso muerto
  necesario en el tercer intento y si la tarjeta lo cubre, lo exige
  o no lo alcanza.
- **Alertas de riesgo y notas del entrenador** — apertura pesada,
  apertura por encima de la mejor marca reciente, saltos superiores
  al 8%, terceros de alcance, kilos dejados en la plataforma, margen
  de categoría mínimo.
- **Página trilingüe de la plataforma** — interfaz completa en
  inglés (predeterminado), portugués y español, con selector
  EN/PT/ES visible y preferencia guardada en `localStorage`. El
  héroe son las tres tarjetas de intento en neón rosa sobre cristal
  oscuro.

![Escalera de intentos por levantamiento, generada por el agente](assets/grafico.svg)

## Ejemplo real (demostración determinística)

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

Planifica tu propia competición desde un JSON (ver
`exemplo/meet.json`):

```console
$ ./bin/ara1713 plan exemplo/meet.json
$ ./bin/ara1713 plan exemplo/meet.json --json
```

La entrada es un objeto de levantador: `bodyweightKg` y `lifts`
(sentadilla / banca / peso muerto, cada uno un máximo de
entrenamiento en kg o un objeto con `trainingMaxKg`, `recentBestKg`,
`openerKg`, `confidence`) son obligatorios; `name`, `sex`
(`male`/`female`), `strategy`
(`conservative`/`balanced`/`aggressive`), `goalTotalKg` y `barKg`
(20 o 15) son opcionales.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Cero
dependencias, nada que instalar.

```console
$ ./bin/ara1713 demo          # demostración sin conexión, levantadora ficticia
$ ./bin/ara1713 serve         # página de la plataforma en http://127.0.0.1:17130/
$ ./bin/ara1713 grafico       # regenera assets/grafico.svg
$ make check                  # pruebas + diff del gráfico determinístico + demo + ejemplo
```

## API (solo local, 127.0.0.1:17130)

| Ruta | Qué |
|---|---|
| `GET /` | Página trilingüe de tarjetas de intento (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1713","porta":17130}` |
| `GET /api/demo` | El plan ficticio de demostración en JSON |
| `POST /api/plan` | Planifica una competición desde el JSON del levantador |

El servidor escucha solo en `127.0.0.1:17130` — nada sale de tu
máquina.

## Pruebas

```console
$ node --test tests/*.test.ts
```

19 pruebas: tarjeta y totales exactos de la demostración, pasos
legales de 2,5 kg e intentos monótonos en las tres estrategias,
discos que suman de vuelta a la carga, rangos de DOTS y límite de
peso corporal, categorías IPF, progresión de calentamiento, alertas
de riesgo, estados de la meta, validación, contrato de la API HTTP
y cobertura trilingüe (claves idénticas en los diccionarios
EN/PT/ES, selector + `localStorage` + inglés predeterminado en el
HTML servido y los tres README enlazándose entre sí).

## Privacidad y límites honestos

- Local y privado: sin cuenta, sin telemetría, sin red externa; tus
  números nunca salen de `127.0.0.1`.
- La selección de intentos es aritmética sobre los números que
  proporcionas. **No** reemplaza a un entrenador, el reglamento de
  la federación ni el consejo médico, y no sabe nada sobre tu
  preparación, lesiones, división de equipamiento o los intentos de
  los levantadores cercanos — las decisiones del día siguen siendo
  tuyas y de tu acompañante.
- El DOTS usa los coeficientes publicados con el peso corporal
  limitado al rango válido; las categorías siguen la lista de la
  IPF. Otras federaciones difieren — comprueba la tuya antes del
  pesaje.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
