---
titulo: "A síntese do amoníaco"
resumo: "A reação que alimenta metade do mundo. Calcula o rendimento e descobre porque é que a fábrica não usa a temperatura ideal."
ano: 11
dificuldade: 3
minutos: 9
autoria: ia
revisto: true

enunciado: "O amoníaco (NH₃), usado no fabrico de adubos, produz-se industrialmente pelo processo de Haber-Bosch, num sistema fechado, a partir de azoto e hidrogénio gasosos. A reação direta é exotérmica."
dados:
  titulo: "Reação"
  valores:
    - "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)"
    - "ΔH < 0"

passos:
  - tipo: numero
    titulo: "Quanto amoníaco, no máximo?"
    enunciado: "Se reagir completamente 6,0 mol de H₂ (com N₂ em excesso), que quantidade de NH₃ se forma?"
    competencia: q11-quant-equacoes
    resposta: { valor: 4.0, tolerancia: 0.05, unidade: "mol" }
    erros:
      - quando: { entre: [8.9, 9.1] }
        mensagem: "Proporção invertida: por cada 3 mol de H₂ formam-se 2 mol de NH₃, por isso há menos NH₃ do que H₂."
        conceito_errado: proporcao-estequiometrica
      - quando: { entre: [11.9, 12.1] }
        mensagem: "A equação diz 3 mol de H₂ → 2 mol de NH₃. Usaste só o coeficiente do NH₃."
        conceito_errado: proporcao-estequiometrica
      - quando: { entre: [5.9, 6.1] }
        mensagem: "Os coeficientes da equação não são iguais: 3 H₂ para 2 NH₃."
        conceito_errado: proporcao-estequiometrica
    dicas:
      - "Lê a equação em quantidade de matéria: 3 mol de H₂ dão 2 mol de NH₃."
    sucesso: "Certo: 6,0 × 2/3 = 4,0 mol."
    resolucao: "Pela equação, 3 mol de H₂ dão 2 mol de NH₃. n(NH₃) = 6,0 × 2/3 = 4,0 mol."

  - tipo: numero
    titulo: "O rendimento"
    enunciado: "Na prática, como a reação é incompleta, obtiveram-se apenas 2,4 mol de NH₃. Qual é o rendimento da reação?"
    competencia: q11-quant-rendimento
    resposta: { valor: 60, tolerancia: 0.5, unidade: "%" }
    erros:
      - quando: { entre: [166, 167] }
        mensagem: "O rendimento é a quantidade obtida a dividir pela prevista (e nunca passa de 100%)."
        conceito_errado: rendimento-invertido
      - quando: { entre: [0.59, 0.61] }
        mensagem: "Quase! Falta multiplicar por 100 para ter a percentagem."
        conceito_errado: rendimento-invertido
    dicas:
      - "η = (quantidade obtida ÷ quantidade prevista) × 100"
    sucesso: "Certo: 2,4 ÷ 4,0 × 100 = 60%."
    resolucao: "η = (quantidade obtida ÷ quantidade prevista) × 100 = (2,4 ÷ 4,0) × 100 = 60%."

  - tipo: associar
    titulo: "Perturbar o equilíbrio"
    enunciado: "O sistema está em equilíbrio. Para cada alteração, indica o sentido que é favorecido, segundo o Princípio de Le Châtelier."
    competencia: q11-eq-le-chatelier
    rotulo_escolha: "Sentido favorecido"
    itens:
      - { id: pressao, rotulo: "Aumentar a pressão (diminuindo o volume)" }
      - { id: temperatura, rotulo: "Aumentar a temperatura" }
      - { id: retirar, rotulo: "Retirar NH₃ à medida que se forma" }
      - { id: catalisador, rotulo: "Adicionar um catalisador" }
    opcoes:
      - { id: direto, texto: "Direto (forma NH₃)" }
      - { id: inverso, texto: "Inverso" }
      - { id: nenhum, texto: "Nenhum" }
    resposta: { pressao: direto, temperatura: inverso, retirar: direto, catalisador: nenhum }
    erros:
      - quando: { item: pressao }
        mensagem: "Aumentar a pressão favorece o sentido em que há menos moléculas de gás: 4 mol de reagentes dão 2 mol de produto."
        conceito_errado: pressao-moles-gasosas
      - quando: { item: temperatura }
        mensagem: "A reação direta é exotérmica. Aumentar a temperatura favorece o sentido que absorve energia: o inverso."
        conceito_errado: temperatura-exo-endo-equilibrio
      - quando: { item: retirar }
        mensagem: "Se retiras um produto, o sistema evolui no sentido de o repor: forma mais NH₃."
        conceito_errado: le-chatelier-concentracao
      - quando: { item: catalisador }
        mensagem: "O catalisador acelera igualmente as reações direta e inversa: o equilíbrio é atingido mais depressa, mas não se desloca."
        conceito_errado: catalisador-equilibrio
    dicas:
      - "Le Châtelier: o sistema reage de forma a contrariar a perturbação."
      - "Conta as moléculas de gás de cada lado da equação: 1 + 3 = 4 contra 2."
    sucesso: "Muito bem!"
    resolucao: "Pressão: sentido direto (4 mol de gás → 2 mol). Temperatura: sentido inverso (a reação direta é exotérmica). Retirar NH₃: sentido direto (o sistema repõe-no). Catalisador: não desloca o equilíbrio."

  - tipo: escolha
    titulo: "O compromisso da fábrica"
    enunciado: "Uma temperatura baixa favorece a formação de NH₃. Então porque é que as fábricas trabalham a cerca de 450 °C?"
    competencia: q11-eq-industria
    opcoes:
      - { id: rapidez, texto: "A temperatura baixa, a reação seria demasiado lenta. 450 °C (com catalisador) é um compromisso entre rendimento e rapidez." }
      - { id: rendimento, texto: "A temperatura alta aumenta a quantidade de NH₃ no equilíbrio." }
      - { id: catalisador, texto: "O catalisador gasta-se se a temperatura for baixa." }
    resposta: rapidez
    erros:
      - quando: { escolheu: rendimento }
        mensagem: "Como a reação direta é exotérmica, aumentar a temperatura *diminui* a quantidade de NH₃ no equilíbrio."
        conceito_errado: temperatura-exo-endo-equilibrio
      - quando: { escolheu: catalisador }
        mensagem: "Um catalisador não se gasta na reação. A questão é a rapidez: a temperatura baixa a reação seria demasiado lenta."
        conceito_errado: catalisador-equilibrio
    sucesso: "Exatamente: é preferível obter menos NH₃ por ciclo, mas muito mais depressa."
    resolucao: "Uma temperatura baixa dá mais NH₃ no equilíbrio, mas a reação fica demasiado lenta. Cerca de 450 °C, com catalisador, é um compromisso entre rendimento e rapidez."

revelacao:
  titulo: "O equilíbrio, ao longo do tempo"
  visual:
    tipo: grafico
    descricao: "Concentrações de N2, H2 e NH3 ao longo do tempo: atingem o equilíbrio; retira-se NH3; o sistema forma mais NH3 até um novo equilíbrio"
    legenda: "Quando se retira NH₃, o sistema contraria a perturbação: consome N₂ e H₂ e forma mais NH₃ até atingir um novo equilíbrio."
    eixo_x: { rotulo: "Tempo", min: 0, max: 10 }
    eixo_y: { rotulo: "Concentração", min: 0, max: 3.2 }
    series:
      - nome: "H₂"
        cor: fisica
        pontos: [[0, 3], [1, 2.1], [2, 1.6], [3, 1.4], [4, 1.35], [6, 1.35], [6.6, 1.15], [7.6, 1.04], [10, 0.99]]
      - nome: "N₂"
        cor: tinta
        pontos: [[0, 1], [1, 0.7], [2, 0.53], [3, 0.47], [4, 0.45], [6, 0.45], [6.6, 0.38], [7.6, 0.35], [10, 0.33]]
      - nome: "NH₃"
        cor: quimica
        pontos: [[0, 0], [1, 0.6], [2, 0.93], [3, 1.07], [4, 1.1], [6, 1.1], [6, 0.5], [6.6, 0.62], [7.6, 0.71], [10, 0.74]]
    zonas:
      - { de: 4, ate: 6, texto: "equilíbrio" }
      - { de: 8, ate: 10, texto: "novo equilíbrio" }
    anotacoes:
      - { x: 6, y: 0.5, texto: "retira-se NH₃", posicao: abaixo-esquerda }
---

Pela equação, **3 mol de H₂ dão 2 mol de NH₃**: com 6,0 mol de H₂ formam-se, no máximo, 4,0 mol de NH₃. Obtendo-se 2,4 mol, o rendimento é **60%**.

Pelo **Princípio de Le Châtelier**:

- **Mais pressão** → sentido direto (4 mol de gás → 2 mol).
- **Mais temperatura** → sentido inverso (a reação direta é exotérmica).
- **Retirar NH₃** → sentido direto (o sistema repõe o que se retira).
- **Catalisador** → não desloca o equilíbrio; só o torna mais rápido.

Na indústria há um **compromisso**: a temperatura baixa daria mais NH₃, mas demasiado devagar. Por isso usa-se cerca de 450 °C, pressão elevada, catalisador de ferro e remoção contínua do NH₃.
