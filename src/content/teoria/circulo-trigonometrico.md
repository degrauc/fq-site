---
titulo: "O círculo trigonométrico"
resumo: "Arrasta o ponto P e vê o seno, o cosseno e a tangente a mudar. Graus, radianos, voltas completas e o sinal em cada quadrante, tudo no mesmo desenho."
ano: 11
competencias:
  - m11-trig-circulo
  - m11-trig-angulos-generalizados
  - m11-trig-radiano
  - m11-trig-relacoes
  - m11-trig-funcoes
  - m11-trig-equacoes
  - m11-trig-modelacao
ordem: 1
interativo: circulo-trigonometrico
autoria: ia
revisto: false
notas_internas: "Rascunho escrito com IA a 13 nov. 2026. Rever o texto e os valores antes de publicar."
---

## O que é

O **círculo trigonométrico** é uma circunferência de **raio 1**, com centro na origem de um referencial.
Os ângulos medem-se a partir do **semieixo positivo Ox**:

- no **sentido positivo**, contrário ao dos ponteiros do relógio;
- no **sentido negativo**, o dos ponteiros do relógio (ângulos negativos).

O lado do ângulo corta a circunferência num ponto *P*. As coordenadas de *P* são o cosseno e o seno do ângulo:

> *P* = (cos α, sen α)
>
> O **cosseno** é a abcissa de *P* (quanto está para a direita ou para a esquerda).
> O **seno** é a ordenada de *P* (quanto está para cima ou para baixo).

Como o raio é 1, o seno e o cosseno estão sempre entre −1 e 1.

A **tangente** é tg α = sen α / cos α. No desenho, é a ordenada do ponto onde o prolongamento de [*OP*] corta a reta *x* = 1. Não está definida quando cos α = 0 (90°, 270°, ...), porque aí [*OP*] é paralelo a essa reta.

## Graus e radianos

Uma volta completa tem 360° ou **2π radianos**. Para converter, basta lembrar que **180° = π rad**:

| Graus | 0° | 30° | 45° | 60° | 90° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|---|
| Radianos | 0 | π/6 | π/4 | π/3 | π/2 | π | 3π/2 | 2π |

Por exemplo, 150° = 150/180 × π = **5π/6** rad.

## Os valores que convém saber

| α | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sen α | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos α | 1 | √3/2 | √2/2 | 1/2 | 0 |
| tg α | 0 | √3/3 | 1 | √3 | não definida |

Todos os outros ângulos notáveis (120°, 135°, 210°, ...) têm os mesmos valores, a menos do **sinal**, que depende do quadrante.

## O sinal em cada quadrante

| | 1.º quadrante | 2.º quadrante | 3.º quadrante | 4.º quadrante |
|---|---|---|---|---|
| sen α | + | + | − | − |
| cos α | + | − | − | + |
| tg α | + | − | + | − |

Não é preciso decorar: o seno é positivo quando *P* está **acima** do eixo Ox, e o cosseno é positivo quando *P* está **à direita** do eixo Oy.

## Ângulos com mais de uma volta

Um ângulo de 390° dá uma volta completa e mais 30°: *P* fica exatamente no mesmo sítio que com 30°. Por isso:

> sen(α + 360°) = sen α  e  cos(α + 360°) = cos α

É por isto que o seno e o cosseno são **funções periódicas**, de período 2π: no gráfico por baixo do círculo, os valores repetem-se a cada volta.

## A fórmula fundamental

*P* está na circunferência de raio 1, por isso, pelo Teorema de Pitágoras:

> sen²α + cos²α = 1

Se souberes o seno e o quadrante, esta fórmula dá-te o cosseno (e vice-versa).

## Ângulos com o mesmo seno ou o mesmo cosseno

Liga as opções por baixo do círculo e observa:

- **α e 180° − α** (π − α) têm o **mesmo seno**: os dois pontos estão à mesma altura, simétricos em relação ao eixo Oy.
- **α e −α** têm o **mesmo cosseno**: os dois pontos estão na mesma vertical, simétricos em relação ao eixo Ox.

Isto é o que se usa para resolver equações. Por exemplo, sen *x* = 1/2 tem, na primeira volta, **duas** soluções: *x* = 30° e *x* = 180° − 30° = 150° (em radianos, π/6 e 5π/6).
