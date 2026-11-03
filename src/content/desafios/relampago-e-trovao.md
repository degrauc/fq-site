---
titulo: "Relâmpago e trovão"
resumo: "Vês o relâmpago, contas os segundos, ouves o trovão. A que distância caiu? E o que acontece ao som quando entra num lago?"
ano: 11
dificuldade: 1
minutos: 6
autoria: ia
revisto: true

enunciado: "Durante uma trovoada, vês um relâmpago e só ouves o trovão alguns segundos depois. A luz chega quase instantaneamente; o som demora mais."
dados:
  titulo: "Dados"
  valores:
    - "v(som no ar) = 340 m s⁻¹"
    - "v(som na água) = 1500 m s⁻¹"

passos:
  - tipo: escolha
    titulo: "Que tipo de onda é o som?"
    enunciado: "O som do trovão é uma onda…"
    competencia: f11-ondas-tipos
    opcoes:
      - { id: mec-long, texto: "mecânica e longitudinal." }
      - { id: mec-trans, texto: "mecânica e transversal." }
      - { id: em-long, texto: "eletromagnética e longitudinal." }
      - { id: em-trans, texto: "eletromagnética e transversal." }
    resposta: mec-long
    erros:
      - quando: { escolheu: mec-trans }
        mensagem: "No som, as partículas do ar oscilam na mesma direção em que a onda se propaga: formam-se compressões e rarefações."
        conceito_errado: som-longitudinal
      - quando: { escolheu: [em-long, em-trans] }
        mensagem: "O som precisa de um meio material para se propagar: é uma onda mecânica. No vazio não há som."
        conceito_errado: som-onda-mecanica
    sucesso: "Certo! É uma onda de pressão."
    resolucao: "O som é uma onda de pressão: precisa de um meio material para se propagar (onda mecânica) e as partículas oscilam na direção de propagação (onda longitudinal)."

  - tipo: numero
    titulo: "A que distância caiu o raio?"
    enunciado: "Ouviste o trovão 6,0 s depois de veres o relâmpago. A que distância caiu o raio? Apresenta o resultado em km."
    competencia: f11-ondas-v-f-lambda
    resposta: { valor: 2.04, tolerancia: 0.03, unidade: "km" }
    erros:
      - quando: { entre: [2000, 2100] }
        mensagem: "Esse valor está em metros. Quanto é em quilómetros?"
        conceito_errado: conversao-unidades
      - quando: { entre: [56, 57.5] }
        mensagem: "A distância é velocidade × tempo, não velocidade ÷ tempo."
        conceito_errado: relacao-d-v-t
    dicas:
      - "Como a luz chega quase instantaneamente, os 6,0 s são o tempo que o som demora a chegar."
      - "d = v × t"
    sucesso: "Certo: 340 × 6,0 = 2040 m ≈ 2,0 km."
    resolucao: "A luz chega quase instantaneamente, por isso o som demora 6,0 s a chegar. d = v × t = 340 × 6,0 = 2040 m ≈ 2,04 km."

  - tipo: numero
    titulo: "O comprimento de onda do ribombar"
    enunciado: "O ribombar do trovão tem uma frequência de cerca de 50 Hz. Qual é o comprimento de onda desse som no ar?"
    competencia: f11-ondas-v-f-lambda
    visual:
      tipo: onda
      descricao: "Onda sonora no ar, com o comprimento de onda por calcular"
      legenda: "O comprimento de onda é a distância entre duas cristas seguidas."
      segmentos:
        - { meio: "Ar", comprimento: 6.8, rotulo: "λ = ?" }
    resposta: { valor: 6.8, tolerancia: 0.05, unidade: "m" }
    erros:
      - quando: { entre: [16900, 17100] }
        mensagem: "v = λ × f, por isso λ = v ÷ f, não v × f."
        conceito_errado: relacao-v-f-lambda
      - quando: { entre: [0.14, 0.15] }
        mensagem: "λ = v ÷ f, não f ÷ v."
        conceito_errado: relacao-v-f-lambda
    dicas:
      - "v = λ × f"
    sucesso: "Certo: λ = 340 ÷ 50 = 6,8 m."
    resolucao: "v = λ × f, logo λ = v ÷ f = 340 ÷ 50 = 6,8 m."

  - tipo: escolha
    titulo: "O som entra num lago"
    enunciado: "Parte do som do trovão passa do ar para a água de um lago. O que acontece?"
    competencia: f11-ondas-v-f-lambda
    opcoes:
      - { id: lambda, texto: "A frequência mantém-se (50 Hz) e o comprimento de onda aumenta para 30 m." }
      - { id: freq, texto: "O comprimento de onda mantém-se (6,8 m) e a frequência aumenta." }
      - { id: nada, texto: "A frequência e o comprimento de onda mantêm-se; só a velocidade muda." }
      - { id: menor, texto: "A frequência mantém-se e o comprimento de onda diminui." }
    resposta: lambda
    erros:
      - quando: { escolheu: freq }
        mensagem: "A frequência é imposta pela fonte e não muda quando a onda passa para outro meio."
        conceito_errado: frequencia-muda-meio
      - quando: { escolheu: nada }
        mensagem: "Se v = λ × f e a velocidade muda, mas a frequência não, então o comprimento de onda tem de mudar."
        conceito_errado: relacao-v-f-lambda
      - quando: { escolheu: menor }
        mensagem: "Na água o som é mais rápido. Com a mesma frequência, λ = v ÷ f fica maior."
        conceito_errado: relacao-v-f-lambda
    dicas:
      - "Quando uma onda muda de meio, a frequência fica igual. O que muda?"
    sucesso: "Exatamente: λ = 1500 ÷ 50 = 30 m."
    resolucao: "A frequência é imposta pela fonte e não muda: continua 50 Hz. Na água, v = 1500 m s⁻¹, logo λ = 1500 ÷ 50 = 30 m. O comprimento de onda aumenta."

revelacao:
  titulo: "Do ar para a água"
  visual:
    tipo: onda
    descricao: "A mesma onda sonora no ar, com comprimento de onda de 6,8 m, e na água, com 30 m"
    legenda: "A frequência é a mesma nos dois meios (50 Hz). Na água o som é mais rápido, por isso cada oscilação ocupa mais espaço."
    segmentos:
      - { meio: "Ar · 340 m/s", comprimento: 6.8, rotulo: "λ = 6,8 m" }
      - { meio: "Água · 1500 m/s", comprimento: 30, rotulo: "λ = 30 m" }
---

O som é uma **onda mecânica longitudinal**: precisa de um meio e as partículas oscilam na direção de propagação.

- **Distância:** como a luz chega quase de imediato, d = v × t = 340 × 6,0 = 2040 m ≈ **2,0 km**. (Regra prática: cada 3 segundos são cerca de 1 km.)
- **Comprimento de onda no ar:** λ = v ÷ f = 340 ÷ 50 = **6,8 m**.
- **Na água:** a frequência é a da fonte e **não muda**. Como o som é mais rápido na água, o comprimento de onda aumenta: λ = 1500 ÷ 50 = **30 m**.
