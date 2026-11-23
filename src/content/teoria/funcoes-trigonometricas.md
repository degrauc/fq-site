---
titulo: "Funções trigonométricas"
resumo: "Do círculo ao gráfico: a sinusoide, o que fazem a, b, c e d em y = a + b sen(c(x − d)), o cosseno como seno deslocado, a tangente e as suas assíntotas, e marés e horas de sol modeladas com estas funções."
ano: 11
competencias:
  - m11-trig-funcoes
  - m11-trig-modelacao
  - m11-trig-equacoes
ordem: 3
interativo: funcoes-trigonometricas
autoria: ia
revisto: false
notas_internas: "Rascunho escrito com IA a 23 nov. 2026, a partir dos tópicos do manual (pp. 80–99). Rever exemplos, os modelos da maré e das horas de sol (D(n) é um modelo simplificado para Lisboa) e a terminologia (coeficiente das dilatações/contrações) antes de publicar."
---

O essencial desta página, para rever depressa.

## Funções periódicas

- Uma função f é **periódica** se existe P > 0 tal que f(x + P) = f(x) para todo o x do domínio. P é um **período**.
- O menor período positivo é o **período fundamental P₀**. Os múltiplos de P₀ (2P₀, 3P₀, ...) também são períodos.
- A **frequência** é f = 1/P₀: quantas vezes o padrão se repete por unidade. Ex.: um coração com P₀ = 0,8 s tem f = 1,25 Hz, ou seja, 75 batimentos por minuto.

## A função seno

- O gráfico de y = sen x chama-se **sinusoide**: é a altura do ponto P no círculo trigonométrico.
- Domínio ℝ; contradomínio [−1, 1]; período fundamental 2π; amplitude 1.
- Zeros: x = kπ (k ∈ ℤ).
- Máximo 1 nos maximizantes x = π/2 + 2kπ; mínimo −1 nos minimizantes x = 3π/2 + 2kπ.

## y = sen(cx)

- |c| > 1: contração horizontal de coeficiente 1/|c|. |c| < 1: dilatação horizontal de coeficiente 1/|c|.
- c < 0: há também uma reflexão no eixo Oy.
- Período: **2π/|c|**. Ex.: sen(2x) tem período π; sen(½x) tem período 4π.

## Transformações de gráficos

- y = f(x) + k: translação vertical (k > 0 sobe; k < 0 desce). (x, y) → (x, y + k).
- y = f(x − k): translação horizontal (k > 0 para a **direita**; k < 0 para a esquerda). (x, y) → (x + k, y).
- y = −f(x): reflexão no eixo Ox. (x, y) → (x, −y).
- y = f(−x): reflexão no eixo Oy. (x, y) → (−x, y).
- y = b·f(x), b > 0: dilatação vertical (b > 1) ou contração vertical (0 < b < 1) de coeficiente b. (x, y) → (x, by).
- y = f(cx), c > 0: contração horizontal (c > 1) ou dilatação horizontal (0 < c < 1) de coeficiente 1/c. (x, y) → (x/c, y).
- Regra prática: fora do parêntesis mexe na vertical, como se lê; dentro mexe na horizontal, ao contrário do que parece.

## A família y = a + b sen(c(x − d))

- A partir de y = sen x, pela ordem: c (contração/dilatação horizontal), d (translação horizontal), b (dilatação/contração vertical e, se b < 0, reflexão no eixo Ox), a (translação vertical).
- Amplitude: |b|. Período: 2π/|c|. Contradomínio: [a − |b|, a + |b|]. Linha do meio: y = a.

## Do gráfico à expressão

- a = (máximo + mínimo)/2; |b| = (máximo − mínimo)/2; |c| = 2π/P; d = abcissa de um ponto onde a curva passa na linha do meio **a subir** (para o seno com b > 0).
- Ex.: máximo 3, mínimo −1, período π, sobe na linha do meio em x = π/4 → y = 1 + 2 sen(2(x − π/4)).
- O mesmo gráfico pode ter várias expressões corretas (por exemplo com cos em vez de sen).

## A função cosseno

- cos x = sen(x + π/2): o gráfico do cosseno é o do seno deslocado π/2 para a esquerda.
- Domínio ℝ; contradomínio [−1, 1]; período 2π; amplitude 1.
- Zeros: x = π/2 + kπ. Máximo 1 em x = 2kπ; mínimo −1 em x = π + 2kπ.
- A família y = a + b cos(c(x − d)) tem as mesmas regras: amplitude |b|, período 2π/|c|, contradomínio [a − |b|, a + |b|].

## A função tangente

- Domínio: ℝ \ {π/2 + kπ, k ∈ ℤ}; nessas retas verticais o gráfico tem **assíntotas**.
- Contradomínio ℝ. Zeros: x = kπ.
- Período π: tg(x + π) = tg x. Em y = tg(cx), o período é π/|c|.
- Não tem máximos nem mínimos (extremos).

## Fenómenos periódicos

- Ex.: maré h(t) = 2 + 1,2 cos(πt/6), t em horas depois da meia-noite. Máximo 3,2 m (0 h, 12 h, 24 h), mínimo 0,8 m (6 h, 18 h), período 12 h.
- Horas decimais → minutos: a parte decimal × 60. 7,25 h = 7 h 15 min.
- Dia do ano: soma os dias dos meses anteriores. 21 de junho = 31 + 28 + 31 + 30 + 31 + 21 = dia 172.
- Equação h(t) = 2,6: cos(πt/6) = 1/2 ⇔ t = 2 + 12k ∨ t = −2 + 12k. Em [0, 24]: t = 2, 10, 14, 22. A água está a 2,6 m ou mais das 0 h às 2 h, das 10 h às 14 h e das 22 h às 24 h.
- Na calculadora gráfica: desenha y₁ = h(x) e y₂ = 2,6 e procura as interseções.
- Horas de sol: D(n) = 12,2 + 2,6 sen(2π(n − 80)/365). D(172) ≈ 14,80 h = 14 h 48 min (calculadora em radianos).
