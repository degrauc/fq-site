---
titulo: "A roda gigante"
resumo: "A cabine da Inês já rodou 870°. Onde está, a que altura, e quando volta a estar lá em cima?"
ano: 11
dificuldade: 2
minutos: 8
autoria: ia
revisto: false
notas_internas: "Primeiro desafio de Matemática A, escrito com IA a 13 nov. 2026. Rever enunciados, valores e erros antes de publicar."

enunciado: "A Inês está numa roda gigante com 20 m de raio, cujo centro está a 22 m do chão. Mede-se a posição da cabine pelo ângulo α que o raio da cabine faz com a horizontal, a partir do lado direito do centro e no sentido contrário ao dos ponteiros do relógio (como no círculo trigonométrico). No início, α = 0°: a cabine está à direita do centro, à altura do centro."
dados:
  titulo: "Dados"
  valores:
    - "raio da roda: 20 m"
    - "altura do centro: 22 m"
    - "ângulo rodado até agora: α = 870°"

passos:
  - tipo: escolha
    titulo: "Tirar as voltas"
    enunciado: "Desde o início, o raio da cabine já rodou 870°. Que ângulo entre 0° e 360° corresponde à mesma posição da cabine?"
    competencia: m11-trig-angulos-generalizados
    opcoes:
      - { id: a, texto: "150°" }
      - { id: b, texto: "510°" }
      - { id: c, texto: "210°" }
      - { id: d, texto: "30°" }
    resposta: a
    erros:
      - quando: { escolheu: b }
        mensagem: "870° − 360° = 510°, mas 510° ainda é mais do que uma volta. Tira outra volta completa."
        conceito_errado: angulo-generalizado-voltas
      - quando: { escolheu: d }
        mensagem: "30° tem o mesmo seno que a posição da cabine, mas não é a mesma posição. Quantas voltas completas cabem em 870°?"
        conceito_errado: angulo-generalizado-voltas
    dicas:
      - "Uma volta completa são 360°: a cabine volta ao mesmo sítio."
      - "Quantas vezes cabe 360° em 870°? Tira-as todas."
    sucesso: "Certo: 870° = 2 × 360° + 150°. Duas voltas completas e mais 150°."
    resolucao: "870° = 2 × 360° + 150°. As duas voltas completas deixam a cabine no mesmo sítio, por isso a posição é a do ângulo de 150°."

  - tipo: escolha
    titulo: "Onde está a cabine?"
    enunciado: "Com α = 150°, onde está a cabine em relação ao centro da roda?"
    competencia: m11-trig-circulo
    opcoes:
      - { id: a, texto: "Acima do centro e à esquerda" }
      - { id: b, texto: "Acima do centro e à direita" }
      - { id: c, texto: "Abaixo do centro e à esquerda" }
      - { id: d, texto: "Abaixo do centro e à direita" }
    resposta: a
    erros:
      - quando: { escolheu: b }
        mensagem: "À direita do centro seria cos α > 0. Entre 90° e 180° (2.º quadrante), o cosseno é negativo."
        conceito_errado: sinal-quadrante
      - quando: { escolheu: [c, d] }
        mensagem: "Abaixo do centro seria sen α < 0. Entre 0° e 180°, o seno é positivo."
        conceito_errado: sinal-quadrante
    dicas:
      - "150° está entre 90° e 180°. Em que quadrante fica?"
      - "Acima ou abaixo diz-te o sinal do seno; à direita ou à esquerda diz-te o sinal do cosseno."
    sucesso: "Certo: 150° está no 2.º quadrante, onde sen α > 0 (acima) e cos α < 0 (à esquerda)."
    resolucao: "150° está no 2.º quadrante. Aí o seno é positivo (a cabine está acima do centro) e o cosseno é negativo (está à esquerda)."

  - tipo: numero
    titulo: "A que altura?"
    enunciado: "A que altura do chão está a cabine quando α = 150°?"
    competencia: m11-trig-modelacao
    resposta: { valor: 32, tolerancia: 0.1, unidade: "m" }
    erros:
      - quando: { entre: [9.9, 10.1] }
        mensagem: "Isso é quanto a cabine está acima do centro. Falta somar a altura do centro."
        conceito_errado: modelo-sem-centro
      - quando: { entre: [11.9, 12.1] }
        mensagem: "Subtraíste: confirma o sinal de sen 150°. A cabine está acima do centro."
        conceito_errado: sinal-quadrante
      - quando: { entre: [4.5, 4.9] }
        mensagem: "Usaste o cosseno. A altura (a ordenada) é dada pelo seno; o cosseno diz quanto a cabine está para a esquerda ou para a direita."
        conceito_errado: troca-seno-cosseno
      - quando: { entre: [39.2, 39.4] }
        mensagem: "Usaste o cosseno (sem o sinal). A altura é dada pelo seno: o cosseno diz quanto a cabine está para o lado."
        conceito_errado: troca-seno-cosseno
    dicas:
      - "Acima do centro, a cabine está a 20 × sen α metros."
      - "Altura = 22 + 20 × sen α, e sen 150° = 1/2."
    sucesso: "Certo: h = 22 + 20 × sen 150° = 22 + 20 × 1/2 = 32 m."
    resolucao: "A cabine está 20 × sen 150° = 20 × 1/2 = 10 m acima do centro. Como o centro está a 22 m do chão, a altura é 22 + 10 = 32 m."

  - tipo: escolha
    titulo: "Em radianos"
    enunciado: "O programa que controla a roda usa radianos. Quanto é α = 150° em radianos?"
    competencia: m11-trig-radiano
    opcoes:
      - { id: a, texto: "5π/6" }
      - { id: b, texto: "5π/3" }
      - { id: c, texto: "6π/5" }
      - { id: d, texto: "150π" }
    resposta: a
    erros:
      - quando: { escolheu: b }
        mensagem: "5π/3 rad = 300°. Lembra-te: π rad = 180°, não 90°."
        conceito_errado: conversao-graus-radianos
      - quando: { escolheu: c }
        mensagem: "Inverteste a fração: 6π/5 rad = 216°. Faz 150/180 × π."
        conceito_errado: conversao-graus-radianos
      - quando: { escolheu: d }
        mensagem: "150π rad seriam 75 voltas! Usa a relação 180° = π rad."
        conceito_errado: conversao-graus-radianos
    dicas:
      - "180° = π rad."
      - "150° = 150/180 × π. Simplifica a fração."
    sucesso: "Certo: 150° = 150/180 × π = 5π/6 rad."
    resolucao: "Como 180° = π rad, 150° = 150/180 × π rad = 5π/6 rad (dividindo 150 e 180 por 30)."

  - tipo: escolha
    titulo: "A mesma altura outra vez"
    enunciado: "Em cada volta, há outra posição em que a cabine também está a 32 m do chão. Que ângulo entre 0° e 360° é esse?"
    competencia: m11-trig-equacoes
    opcoes:
      - { id: a, texto: "30°" }
      - { id: b, texto: "210°" }
      - { id: c, texto: "330°" }
      - { id: d, texto: "60°" }
    resposta: a
    erros:
      - quando: { escolheu: b }
        mensagem: "210° é −150° mais uma volta: tem o mesmo cosseno que 150°, não o mesmo seno. Aí a cabine estaria abaixo do centro."
        conceito_errado: mesmo-seno-suplementar
      - quando: { escolheu: c }
        mensagem: "sen 330° = −1/2: a cabine estaria 10 m abaixo do centro, a 12 m do chão."
        conceito_errado: sinal-quadrante
      - quando: { escolheu: d }
        mensagem: "sen 60° = √3/2 ≈ 0,87: a cabine estaria a cerca de 39 m. Procura outro ângulo com seno 1/2."
        conceito_errado: mesmo-seno-suplementar
    dicas:
      - "Mesma altura = mesmo seno. Procura o ângulo com sen α = 1/2 que não é 150°."
      - "α e 180° − α têm o mesmo seno."
    sucesso: "Certo: sen 30° = sen 150° = 1/2. As duas posições estão à mesma altura, simétricas em relação à vertical que passa pelo centro."
    resolucao: "A altura é 32 m quando sen α = 1/2. Na primeira volta, há duas soluções: α = 30° e α = 180° − 30° = 150°. A outra posição é, por isso, α = 30°."

revelacao:
  titulo: "A cabine no círculo trigonométrico"
---

A roda gigante **é** um círculo trigonométrico, só que com raio 20 m em vez de 1 e com o centro a 22 m do chão.

- O ângulo de 870° dá **duas voltas completas** e mais 150°: 870° = 2 × 360° + 150°.
- 150° (ou **5π/6 rad**) está no **2.º quadrante**: seno positivo (acima do centro), cosseno negativo (à esquerda).
- A altura da cabine é *h* = 22 + 20 sen α. Com α = 150°: *h* = 22 + 20 × 1/2 = **32 m**.
- Os ângulos α e 180° − α têm o **mesmo seno**, por isso a cabine está à mesma altura em 30° e em 150°.

O erro mais comum é usar o cosseno para a altura. No círculo trigonométrico, a altura de *P* é sempre o **seno**.

Para ver isto a mexer, abre a teoria do círculo trigonométrico e experimenta α = 150° e a opção «Ângulo com o mesmo seno».
