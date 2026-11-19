---
titulo: "A molécula de cloro"
resumo: "Curva de energia em função da distância internuclear: comprimento e energia de ligação, atrações e repulsões, energia por molécula."
ano: 10
dificuldade: 2
minutos: 8
autoria: ia
revisto: false
notas_internas: "Curvas calculadas com um potencial de Morse (mais íngreme a curta distância), com os valores reais: Cl₂ 199 pm e 242 kJ/mol; H₂ 74 pm e 436 kJ/mol. Linguagem no registo dos exames nacionais."

enunciado: "O gráfico representa a energia de um sistema constituído por dois átomos de cloro, em função da distância entre os respetivos núcleos. Considera-se nula a energia do sistema quando os átomos estão muito afastados."

passos:
  - tipo: escolha
    titulo: "Leitura do gráfico"
    enunciado: "Selecione a opção que indica, respetivamente, o comprimento de ligação e a energia de ligação na molécula de cloro, Cl₂."
    competencia: q10-ligacao-estabilidade
    visual:
      tipo: grafico
      descricao: "Energia do sistema de dois átomos de cloro em função da distância internuclear: nula para grandes distâncias, mínima (−242 kJ/mol) a 199 pm e a aumentar acentuadamente para distâncias menores."
      eixo_x: { rotulo: "Distância internuclear / pm", min: 100, max: 400, marcas: [199, 300, 400] }
      eixo_y: { rotulo: "Energia / kJ mol⁻¹", min: -300, max: 200, marcas: [-242, 0] }
      series:
        - nome: "Cl₂"
          cor: quimica
          pontos: [[165, 193], [170, 32], [175, -78], [180, -153], [185, -200], [190, -227], [195, -239], [199, -242], [205, -239], [210, -233], [215, -224], [220, -214], [230, -190], [240, -166], [250, -143], [260, -122], [270, -103], [280, -86], [290, -72], [300, -60], [310, -50], [320, -41], [330, -34], [340, -28], [350, -23], [360, -19], [370, -16], [380, -13], [390, -10], [400, -9]]
    opcoes:
      - { id: certo, texto: "199 pm e 242 kJ mol⁻¹" }
      - { id: sinal, texto: "199 pm e −242 kJ mol⁻¹" }
      - { id: zero, texto: "A distância a que a energia do sistema é nula e 242 kJ mol⁻¹" }
      - { id: afastados, texto: "400 pm e 0 kJ mol⁻¹" }
    resposta: certo
    erros:
      - quando: { escolheu: sinal }
        mensagem: "−242 kJ mol⁻¹ é a energia do sistema no mínimo. A energia de ligação é a energia necessária para separar os átomos (ou a libertada quando a ligação se forma): é um valor **positivo**."
        conceito_errado: curva-energia-ligacao
      - quando: { escolheu: zero }
        mensagem: "O comprimento de ligação corresponde à distância a que a energia do sistema é **mínima**, e não nula."
        conceito_errado: curva-energia-ligacao
      - quando: { escolheu: afastados }
        mensagem: "A grandes distâncias os átomos praticamente não interagem: não há ligação. A ligação corresponde ao mínimo de energia."
        conceito_errado: curva-energia-ligacao
    dicas:
      - "A ligação forma-se à distância a que a energia do sistema é mínima."
    sucesso: "Correto. O comprimento de ligação é a distância do mínimo e a energia de ligação é a profundidade desse mínimo."
    resolucao: "A ligação corresponde ao mínimo de energia do sistema. O comprimento de ligação é a distância internuclear desse mínimo (199 pm). A energia de ligação é a energia necessária para separar os átomos a partir dessa posição, igual em módulo à energia mínima do sistema: 242 kJ mol⁻¹."

  - tipo: escolha
    titulo: "A curta distância"
    enunciado: "Para distâncias internucleares inferiores a 199 pm, a energia do sistema aumenta acentuadamente. Selecione a opção que explica este aumento."
    competencia: q10-ligacao-estabilidade
    opcoes:
      - { id: repulsoes, texto: "As repulsões entre os núcleos e entre os eletrões dos dois átomos passam a predominar sobre as atrações." }
      - { id: atracoes, texto: "As atrações entre o núcleo de cada átomo e os eletrões do outro átomo aumentam." }
      - { id: ioes, texto: "Os átomos transferem eletrões entre si e formam-se iões." }
      - { id: afastados, texto: "Os átomos deixam de interagir uns com os outros." }
    resposta: repulsoes
    erros:
      - quando: { escolheu: atracoes }
        mensagem: "O aumento das atrações faria **diminuir** a energia do sistema. Um aumento de energia indica que predominam as repulsões."
        conceito_errado: curva-energia-ligacao
      - quando: { escolheu: ioes }
        mensagem: "Os dois átomos são do mesmo elemento: não há transferência de eletrões. A ligação no Cl₂ é covalente."
        conceito_errado: tipo-ligacao-elementos
      - quando: { escolheu: afastados }
        mensagem: "Os átomos deixam de interagir a grandes distâncias, onde a energia é praticamente nula. A curta distância, a interação é muito intensa."
        conceito_errado: curva-energia-ligacao
    dicas:
      - "Quando os núcleos estão muito próximos, que interações aumentam mais: as atrações ou as repulsões?"
    sucesso: "Correto. A distâncias muito curtas, as repulsões núcleo–núcleo e eletrão–eletrão predominam."
    resolucao: "Quando os átomos se aproximam além do comprimento de ligação, as repulsões entre os dois núcleos e entre os eletrões dos dois átomos aumentam mais do que as atrações. As repulsões passam a predominar, e a energia do sistema aumenta acentuadamente."

  - tipo: numero
    titulo: "Energia por molécula"
    enunciado: "Calcule a energia mínima necessária para quebrar a ligação numa **molécula** de Cl₂. Apresente o resultado em 10⁻¹⁹ J."
    competencia: q10-ligacao-estabilidade
    dados:
      titulo: "Dados"
      valores:
        - "Energia de ligação Cl–Cl: 242 kJ mol⁻¹"
        - "Nₐ = 6,02 × 10²³ mol⁻¹"
    resposta: { valor: 4.02, tolerancia: 0.03, unidade: "× 10⁻¹⁹ J" }
    erros:
      - quando: { entre: [241, 243] }
        mensagem: "242 kJ é a energia para quebrar as ligações de **uma mole** de moléculas. Para uma molécula, divida pela constante de Avogadro."
        conceito_errado: energia-por-mole-vs-molecula
      - quando: { entre: [0.0039, 0.0041] }
        mensagem: "Converta a energia para joules antes de dividir: 242 kJ = 2,42 × 10⁵ J."
        conceito_errado: conversao-unidades
      - quando: { entre: [-4.05, -3.99] }
        mensagem: "A energia necessária para quebrar a ligação é positiva: tem de ser fornecida à molécula."
        conceito_errado: curva-energia-ligacao
    dicas:
      - "Uma mole de moléculas tem 6,02 × 10²³ moléculas."
      - "E = 2,42 × 10⁵ J ÷ 6,02 × 10²³"
    sucesso: "Correto: E = 4,02 × 10⁻¹⁹ J por molécula."
    resolucao: "Por mole de moléculas são necessários 242 kJ = 2,42 × 10⁵ J. Para uma molécula: E = 2,42 × 10⁵ J / 6,02 × 10²³ = 4,02 × 10⁻¹⁹ J."

  - tipo: escolha
    titulo: "Cloro e hidrogénio"
    enunciado: "No gráfico apresentam-se as curvas de energia das moléculas de hidrogénio, H₂, e de cloro, Cl₂. Selecione a opção correta."
    competencia: q10-ligacao-estabilidade
    visual:
      tipo: grafico
      descricao: "Curvas de energia em função da distância internuclear: H₂ com mínimo de −436 kJ/mol a 74 pm; Cl₂ com mínimo de −242 kJ/mol a 199 pm."
      eixo_x: { rotulo: "Distância internuclear / pm", min: 0, max: 400, marcas: [74, 199, 300, 400] }
      eixo_y: { rotulo: "Energia / kJ mol⁻¹", min: -500, max: 200, marcas: [-436, -242, 0] }
      series:
        - nome: "H₂"
          cor: fisica
          pontos: [[42, 193], [45, 42], [50, -151], [55, -280], [60, -362], [65, -409], [70, -431], [74, -436], [80, -431], [85, -420], [90, -405], [95, -387], [100, -368], [110, -326], [120, -284], [130, -245], [140, -209], [150, -177], [160, -149], [170, -125], [180, -104], [190, -87], [200, -72], [220, -50], [240, -34], [260, -23], [280, -16], [300, -11], [320, -7], [340, -5], [360, -3], [380, -2], [400, -2]]
        - nome: "Cl₂"
          cor: quimica
          pontos: [[165, 193], [170, 32], [175, -78], [180, -153], [185, -200], [190, -227], [195, -239], [199, -242], [205, -239], [210, -233], [215, -224], [220, -214], [230, -190], [240, -166], [250, -143], [260, -122], [270, -103], [280, -86], [290, -72], [300, -60], [320, -41], [340, -28], [360, -19], [380, -13], [400, -9]]
    opcoes:
      - { id: h2, texto: "A ligação na molécula de H₂ é mais forte e mais curta do que a ligação na molécula de Cl₂." }
      - { id: cl2-comprida, texto: "A ligação na molécula de Cl₂ é mais forte, porque o seu comprimento de ligação é maior." }
      - { id: iguais, texto: "As duas ligações têm a mesma energia de ligação, porque ambas são ligações simples." }
      - { id: cl2-profundo, texto: "A ligação na molécula de Cl₂ é mais forte, porque o mínimo da sua curva de energia é menos profundo." }
    resposta: h2
    erros:
      - quando: { escolheu: cl2-comprida }
        mensagem: "Um comprimento de ligação maior não indica uma ligação mais forte. A força da ligação lê-se na **profundidade** do mínimo de energia."
        conceito_errado: curva-energia-ligacao
      - quando: { escolheu: iguais }
        mensagem: "Ligações do mesmo tipo (simples) entre átomos diferentes podem ter energias muito diferentes. Compare a profundidade dos dois mínimos."
        conceito_errado: curva-energia-ligacao
      - quando: { escolheu: cl2-profundo }
        mensagem: "Quanto **mais** profundo o mínimo, mais energia é necessária para separar os átomos e mais forte é a ligação."
        conceito_errado: curva-energia-ligacao
    dicas:
      - "Compare, nas duas curvas, a distância do mínimo e a profundidade do mínimo."
    sucesso: "Correto. A ligação no H₂ (436 kJ mol⁻¹, 74 pm) é mais forte e mais curta do que no Cl₂ (242 kJ mol⁻¹, 199 pm)."
    resolucao: "O mínimo da curva do H₂ é mais profundo (−436 kJ mol⁻¹, contra −242 kJ mol⁻¹), pelo que a energia de ligação é maior e a ligação é mais forte. Esse mínimo ocorre a uma distância menor (74 pm, contra 199 pm), pelo que a ligação é também mais curta."

revelacao:
  titulo: "Síntese"
---

Na curva de energia de uma molécula diatómica em função da distância internuclear:

- A **grandes distâncias**, os átomos praticamente não interagem e a energia do sistema é nula.
- À medida que os átomos se aproximam, **predominam as atrações** (entre o núcleo de cada átomo e os eletrões do outro) e a energia diminui.
- A **distâncias muito curtas**, **predominam as repulsões** (núcleo–núcleo e eletrão–eletrão) e a energia aumenta acentuadamente.
- O **comprimento de ligação** é a distância a que a energia é mínima. A **energia de ligação** é a energia necessária para separar os átomos a partir dessa posição, igual em módulo à energia mínima.
- A energia de ligação é dada por mole de moléculas. Para uma molécula, divide-se pela constante de Avogadro.
