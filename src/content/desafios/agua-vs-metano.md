---
titulo: "Água vs. metano: quem ferve primeiro?"
resumo: "Duas moléculas pequenas, com massas quase iguais. Uma ferve a 100 °C, a outra a −161 °C. Descobre porquê."
ano: 10
dificuldade: 2
minutos: 6
autoria: ia
revisto: true

enunciado: "A água (H₂O) e o metano (CH₄) têm massas molares muito parecidas: 18 g mol⁻¹ e 16 g mol⁻¹. Mas, à pressão atmosférica normal, a água ferve a 100 °C e o metano a −161 °C. A explicação está na forma das moléculas."

passos:
  - tipo: escolha
    titulo: "A forma da molécula de água"
    enunciado: "O átomo de oxigénio da água tem dois pares de eletrões ligantes e dois pares não ligantes. Qual é a geometria da molécula de água?"
    competencia: q10-ligacao-geometria-polaridade
    opcoes:
      - { id: angular, texto: "Angular" }
      - { id: linear, texto: "Linear" }
      - { id: tetraedrica, texto: "Tetraédrica" }
      - { id: piramidal, texto: "Piramidal trigonal" }
    resposta: angular
    erros:
      - quando: { escolheu: linear }
        mensagem: "Os dois pares não ligantes do oxigénio repelem os pares ligantes e \"dobram\" a molécula."
        conceito_errado: pares-nao-ligantes-geometria
      - quando: { escolheu: tetraedrica }
        mensagem: "Os quatro pares de eletrões dispõem-se num tetraedro, mas a geometria da molécula descreve só a posição dos átomos. Só há três átomos."
        conceito_errado: geometria-pares-vs-atomos
      - quando: { escolheu: piramidal }
        mensagem: "Piramidal trigonal é a geometria de moléculas como o NH₃, com três átomos ligados ao átomo central. Na água há só dois."
        conceito_errado: geometria-pares-vs-atomos
    dicas:
      - "Os pares de eletrões (ligantes e não ligantes) afastam-se o mais possível uns dos outros."
      - "A geometria da molécula descreve a posição dos átomos, não a dos pares não ligantes."
    sucesso: "Certo! Ângulo de cerca de 104,5°."
    resolucao: "À volta do oxigénio há 4 pares de eletrões (2 ligantes e 2 não ligantes), que se afastam o mais possível. A geometria da molécula descreve só a posição dos átomos: a água é angular (cerca de 104,5°)."

  - tipo: associar
    titulo: "Polar ou apolar?"
    enunciado: "Classifica cada molécula. Pensa na polaridade das ligações e na forma da molécula."
    competencia: q10-ligacao-geometria-polaridade
    rotulo_escolha: "A molécula é"
    itens:
      - { id: h2o, rotulo: "H₂O (angular)", visual: { tipo: molecula, molecula: h2o } }
      - { id: ch4, rotulo: "CH₄ (tetraédrica)", visual: { tipo: molecula, molecula: ch4 } }
      - { id: co2, rotulo: "CO₂ (linear)", visual: { tipo: molecula, molecula: co2 } }
    opcoes:
      - { id: polar, texto: "Polar" }
      - { id: apolar, texto: "Apolar" }
    resposta: { h2o: polar, ch4: apolar, co2: apolar }
    erros:
      - quando: { itens: [ch4, co2], escolheu: polar }
        mensagem: "As ligações C–H e C=O são polares, mas a molécula é simétrica: os efeitos das ligações anulam-se."
        conceito_errado: polaridade-ligacao-vs-molecula
      - quando: { item: h2o }
        mensagem: "A molécula de água é angular: os efeitos das duas ligações O–H não se anulam."
        conceito_errado: polaridade-ligacao-vs-molecula
    dicas:
      - "Uma molécula com ligações polares pode ser apolar, se for simétrica."
    sucesso: "Muito bem!"
    resolucao: "H₂O é angular: os efeitos das duas ligações O–H não se anulam, logo é polar. CH₄ (tetraédrica) e CO₂ (linear) são simétricas: os efeitos das ligações anulam-se e são apolares."

  - tipo: escolha
    titulo: "Então, porque é que a água ferve tão tarde?"
    enunciado: "Quando um líquido ferve, as suas moléculas separam-se umas das outras. Qual é a melhor explicação para a diferença de 261 °C?"
    competencia: q10-ligacao-intermoleculares
    opcoes:
      - { id: hidrogenio, texto: "Entre moléculas de água formam-se ligações de hidrogénio, muito mais fortes do que as forças entre moléculas de metano." }
      - { id: covalentes, texto: "Para ferver a água é preciso partir as ligações O–H, que são mais fortes do que as ligações C–H." }
      - { id: massa, texto: "A molécula de água tem maior massa molar." }
    resposta: hidrogenio
    erros:
      - quando: { escolheu: covalentes }
        mensagem: "Ao ferver, as moléculas afastam-se umas das outras, mas não se partem: as ligações covalentes O–H ficam intactas. O vapor de água continua a ser H₂O."
        conceito_errado: ebulicao-quebra-ligacoes
      - quando: { escolheu: massa }
        mensagem: "18 g mol⁻¹ contra 16 g mol⁻¹ é uma diferença muito pequena. Não explica 261 °C."
        conceito_errado: massa-molar-ebulicao
    dicas:
      - "Ferver é vencer as forças *entre* moléculas, não as ligações *dentro* das moléculas."
    sucesso: "Exatamente."
    resolucao: "Ferver é separar as moléculas umas das outras. Entre moléculas de água há ligações de hidrogénio, muito mais fortes do que as forças de Van der Waals entre moléculas de metano. As ligações covalentes não se partem."

revelacao:
  titulo: "Ligações de hidrogénio"
  visual:
    tipo: molecula
    molecula: agua-ligacoes-h
    legenda: "O hidrogénio (δ+) de uma molécula de água é atraído pelo oxigénio (δ−) de outra. Para a água ferver, é preciso vencer estas ligações."
---

A água e o metano têm massas molares quase iguais, por isso a diferença tem de estar nas **forças entre as moléculas**.

- A molécula de água é **angular** e **polar**. O hidrogénio de uma molécula liga-se ao oxigénio de outra: são as **ligações de hidrogénio**.
- O metano é **tetraédrico** e **apolar**. Entre as suas moléculas só há forças de Van der Waals fracas.

Para ferver a água é preciso vencer as ligações de hidrogénio, o que exige muito mais energia. Atenção: ao ferver, nenhuma molécula se parte. O vapor de água continua a ser H₂O.
