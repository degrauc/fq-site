---
titulo: "Declive e inclinação de uma reta"
resumo: "Roda uma reta e vê o ângulo e o declive mudarem juntos: m = tg α. Usa esta ligação para escrever equações, encontrar perpendiculares, o ângulo de duas retas, áreas, tangentes à circunferência e cos α."
ano: 11
competencias:
  - m11-geo-inclinacao
  - m11-geo-retas-plano
  - m11-geo-inclinacao-problemas
ordem: 1
interativo: declive-inclinacao
autoria: ia
revisto: false
notas_internas: "Rascunho escrito com IA a 23 nov. 2026, a partir dos tópicos do manual (pp. 144–154). As competências m11-geo-* são provisórias (confirmar com as AE). Rever exemplos e terminologia antes de publicar."
---

O essencial desta página, para rever depressa.

## Retas no plano (revisão)

- Uma reta fica definida por um ponto A e um **vetor diretor** u = (u₁, u₂) (por exemplo u = B − A, com B outro ponto da reta).
- **Equação vetorial:** (x, y) = A + k u, k ∈ ℝ. Ex.: (x, y) = (−2, −1) + k(3, 2).
- **Declive:** m = u₂/u₁ (quanto a reta sobe por cada 1 para a direita).
- **Equação reduzida:** y = mx + b, em que b é a ordenada na origem.
- **Retas paralelas** têm vetores diretores colineares, logo o mesmo declive.
- **Retas verticais** (u₁ = 0) não têm declive nem equação reduzida da forma y = mx + b: a equação é x = c.

## Inclinação de uma reta

- A **inclinação** é o ângulo α que o semieixo positivo Ox faz com a reta, medido no sentido positivo, com α ∈ [0°, 180°[.
- Reta horizontal: α = 0° e m = 0. Declive positivo: 0° < α < 90°. Reta vertical: α = 90° (não tem declive). Declive negativo: 90° < α < 180°.
- **m = tg α** (para α ≠ 90°): andando 1 para a direita, a reta sobe m, e tg α = m/1.

## Do declive à inclinação

- Na calculadora (em graus), tan⁻¹(m) dá um ângulo entre −90° e 90°.
- Se m ≥ 0, α = tan⁻¹(m). Se m < 0, α = tan⁻¹(m) + 180°.
- Ex.: m = −2 → tan⁻¹(−2) ≈ −63,43° → α ≈ 116,57°.

## Aplicações

- **Reta dada a inclinação e um ponto:** m = tg α e depois usa-se o ponto para obter b. Ex.: α = 135° e P(2, 1): m = −1, 1 = −2 + b, logo r: y = −x + 3.
- **Retas perpendiculares:** as inclinações diferem 90° e mᵣ × mₛ = −1, ou seja, mₛ = −1/mᵣ. Se uma é horizontal, a outra é vertical.
- **Ângulo de duas retas:** é o menor dos ângulos que formam, entre 0° e 90°. Calcula-se |αᵣ − αₛ| e, se passar de 90°, faz-se 180° menos esse valor. Ex.: y = 2x + 1 e y = −x + 4: 63,43° e 135°, diferença 71,57°, logo θ ≈ 71,57°.
- **Áreas:** escreve-se a equação da reta e calculam-se os vértices (pontos de interseção com os eixos ou com outras retas). Ex.: inclinação 120° e B(0, 3): y = −√3x + 3, A(√3, 0), área de [OAB] = 3√3/2.
- **Retas tangentes à circunferência:** a tangente em T é perpendicular ao raio [CT]. Calcula-se o declive do raio, depois m = −1/m_CT, e usa-se T. Ex.: C(1, 1), T(2, 3): m_CT = 2, m = −1/2, y − 3 = −½(x − 2), ou seja, y = −½x + 4.
- **cos α a partir do declive:** 1 + tg²α = 1/cos²α, logo cos α = ±1/√(1 + m²), com o sinal de m (α no 1.º quadrante se m > 0, no 2.º se m < 0). Ex.: m = −2 → cos α = −1/√5 = −√5/5.
