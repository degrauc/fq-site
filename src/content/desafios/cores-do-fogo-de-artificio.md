---
titulo: "As cores do fogo de artifício"
resumo: "Ajuda uma equipa de pirotecnia a preparar o espetáculo de passagem de ano: descobre de onde vem cada cor, porque é que o azul é tão difícil e que metais há num foguete."
ano: 10
dificuldade: 3
minutos: 12
autoria: ia
revisto: false
notas_internas: "Nível exame. Contexto da AL do teste de chama (q10-eletroes-teste-chama), com espetros e energia dos fotões. Espetros simplificados: só as riscas visíveis mais intensas (valores reais aproximados, em nm)."

enunciado: "Faltam três dias para a passagem de ano e a equipa de pirotecnia da tua cidade está a preparar o espetáculo. Cada cor de um foguete vem de um sal metálico escondido lá dentro. A técnica responsável, a Inês, pediu-te ajuda para escolher os sais e perceber porque é que o fogo tem cor."

passos:
  - tipo: escolha
    titulo: "Um pó branco que dá vermelho"
    enunciado: "Para o vermelho, a Inês usa nitrato de estrôncio, que é um pó **branco**. No laboratório da escola, o sulfato de cobre(II), que é **azul**, dá uma chama **verde**. Então, de onde vem a cor do fogo?"
    competencia: q10-eletroes-teste-chama
    opcoes:
      - { id: emissao, texto: "A explosão fornece energia e excita os eletrões dos átomos do metal. Quando voltam a níveis de menor energia, emitem luz com energias próprias do elemento. A cor do pó não interessa, porque não é luz emitida." }
      - { id: reage, texto: "Na explosão, o sal reage e forma uma substância nova com a cor do fogo." }
      - { id: absorve, texto: "O sal absorve a luz da explosão e devolve só a parte com a sua cor." }
      - { id: quente, texto: "A explosão aquece tanto o sal que ele brilha. A cor depende só da temperatura a que chega." }
    resposta: emissao
    erros:
      - quando: { escolheu: reage }
        mensagem: "Se a cor viesse de uma substância nova, o mesmo metal daria cores diferentes conforme o sal. Mas qualquer sal de estrôncio dá vermelho: a cor vem do **elemento** metálico."
        conceito_errado: cor-vem-do-catiao
      - quando: { escolheu: absorve }
        mensagem: "Isso explica a cor do pó à luz do dia (luz refletida). No fogo, a luz vem do próprio sal: é luz **emitida**."
        conceito_errado: cor-substancia-vs-emissao
      - quando: { escolheu: quente }
        mensagem: "Se a cor dependesse só da temperatura, todos os sais dariam a mesma cor à mesma temperatura. Cada elemento dá a sua cor, porque tem os seus próprios níveis de energia."
        conceito_errado: cor-substancia-vs-emissao
    dicas:
      - "A cor de um pó é a luz que ele reflete. A cor de uma chama é luz que sai da própria amostra. São a mesma coisa?"
    sucesso: "Isso mesmo: a cor do pó é luz refletida, mas a cor do fogo é luz emitida pelos átomos excitados."
    resolucao: "A cor de um pó é a cor da luz que ele reflete, e não diz nada sobre a luz que emite. Na explosão, como na chama do teste de chama, a energia excita os eletrões dos átomos do metal. Quando voltam a níveis de menor energia, emitem fotões com energias que dependem dos níveis do elemento. Por isso o estrôncio dá sempre vermelho e o cobre dá sempre verde, seja qual for a cor do sal."

  - tipo: associar
    titulo: "Porque é que o azul é tão difícil?"
    enunciado: "Os pirotécnicos dizem que o azul é a cor mais difícil de conseguir: poucos elementos têm transições com a energia certa. Ordena a energia dos fotões que dão cada cor."
    competencia: q10-eletroes-fotoes
    rotulo_escolha: "Os fotões têm"
    itens:
      - { id: vermelho, rotulo: "Fogo vermelho" }
      - { id: verde, rotulo: "Fogo verde" }
      - { id: azul, rotulo: "Fogo azul" }
    opcoes:
      - { id: menor, texto: "Menor energia" }
      - { id: media, texto: "Energia intermédia" }
      - { id: maior, texto: "Maior energia" }
    resposta: { vermelho: menor, verde: media, azul: maior }
    erros:
      - quando: { item: vermelho, escolheu: maior }
        mensagem: "Associamos o vermelho ao «quente», mas na luz é ao contrário: no visível, os fotões vermelhos são os de **menor** energia."
        conceito_errado: energia-cor-fotao
      - quando: { item: azul, escolheu: menor }
        mensagem: "No espetro visível, a energia dos fotões aumenta do vermelho para o violeta. O azul está perto do violeta."
        conceito_errado: energia-cor-fotao
    dicas:
      - "Lembra-te da ordem do espetro visível: vermelho, laranja, amarelo, verde, azul, violeta. A frequência (e a energia) aumenta nesse sentido."
    sucesso: "Certo! Para dar azul, o eletrão tem de descer entre níveis bem afastados em energia, o que é raro."
    resolucao: "A energia de um fotão é diretamente proporcional à frequência da luz. No visível, a frequência aumenta do vermelho para o violeta. Por isso os fotões vermelhos têm menor energia, os verdes energia intermédia e os azuis maior energia."

  - tipo: numero
    titulo: "O amarelo que aparece sem ser chamado"
    enunciado: "O sódio é o pesadelo da Inês: basta uma impureza para o fogo ficar amarelado. Calcula a energia do fotão emitido quando o eletrão do sódio passa do nível excitado para o estado fundamental. Apresenta o resultado em × 10⁻¹⁹ J."
    competencia: q10-eletroes-espectro-hidrogenio
    dados:
      titulo: "Energia do eletrão de valência do sódio"
      valores:
        - "Nível excitado: −4,86 × 10⁻¹⁹ J"
        - "Estado fundamental: −8,23 × 10⁻¹⁹ J"
    resposta: { valor: 3.37, tolerancia: 0.02, unidade: "× 10⁻¹⁹ J" }
    erros:
      - quando: { entre: [-3.40, -3.34] }
        mensagem: "O valor está certo, mas o sinal não. A energia de um fotão é sempre positiva: é a diferença entre o nível de partida e o de chegada, em valor absoluto."
        conceito_errado: diferenca-niveis
      - quando: { entre: [13.0, 13.2] }
        mensagem: "Somaste as duas energias. O fotão leva a **diferença** entre os dois níveis."
        conceito_errado: diferenca-niveis
      - quando: { entre: [4.85, 4.87] }
        mensagem: "Essa é a energia de um dos níveis. O fotão leva a diferença entre o nível excitado e o estado fundamental."
        conceito_errado: diferenca-niveis
      - quando: { entre: [8.22, 8.24] }
        mensagem: "Essa é a energia de remoção a partir do estado fundamental. Aqui o eletrão não sai do átomo: só desce de nível."
        conceito_errado: excitar-vs-ionizar
    dicas:
      - "Ao descer de nível, o eletrão perde energia, e essa energia sai como um fotão."
      - "E(fotão) = E(excitado) − E(fundamental) = −4,86 − (−8,23)"
    sucesso: "Certo: 3,37 × 10⁻¹⁹ J. É a luz amarela do sódio, a 589 nm."
    resolucao: "Na transição para o estado fundamental, o eletrão perde a diferença de energia entre os dois níveis, que é emitida como um fotão: E = −4,86 − (−8,23) = 3,37 × 10⁻¹⁹ J. Este fotão corresponde à luz amarela do sódio."

  - tipo: associar
    titulo: "Que metais tem este foguete?"
    enunciado: "Um foguete de um fornecedor novo chegou sem lista de ingredientes. A Inês analisou a luz dele com um espetroscópio. Compara o espetro do foguete com os espetros dos metais que podem lá estar."
    competencia: q10-eletroes-espectros-elementos
    visual:
      tipo: espetro-riscas
      descricao: "Espetros de emissão, na mesma escala de 400 a 700 nm. Foguete: riscas a 511, 515, 522, 569, 578, 589, 590 e 615 nm. Lítio: 460, 610 e 671 nm. Sódio: 569, 589, 590 e 615 nm. Cobre: 511, 515, 522 e 578 nm. Bário: 455, 493, 554, 614 e 650 nm."
      legenda: "Espetros simplificados: só as riscas visíveis mais intensas."
      espetros:
        - nome: "Foguete"
          riscas: [{ nm: 510.5, intensidade: 0.8 }, { nm: 515.3, intensidade: 0.9 }, { nm: 521.8, intensidade: 1 }, { nm: 568.8, intensidade: 0.3 }, { nm: 578.2, intensidade: 0.5 }, { nm: 589.0, intensidade: 1 }, { nm: 589.6, intensidade: 1 }, { nm: 615.4, intensidade: 0.3 }]
        - nome: "Lítio"
          riscas: [{ nm: 460.3, intensidade: 0.3 }, { nm: 610.4, intensidade: 0.45 }, { nm: 670.8, intensidade: 1 }]
        - nome: "Sódio"
          riscas: [{ nm: 568.8, intensidade: 0.3 }, { nm: 589.0, intensidade: 1 }, { nm: 589.6, intensidade: 1 }, { nm: 615.4, intensidade: 0.3 }]
        - nome: "Cobre"
          riscas: [{ nm: 510.5, intensidade: 0.8 }, { nm: 515.3, intensidade: 0.9 }, { nm: 521.8, intensidade: 1 }, { nm: 578.2, intensidade: 0.5 }]
        - nome: "Bário"
          riscas: [{ nm: 455.4, intensidade: 0.7 }, { nm: 493.4, intensidade: 0.5 }, { nm: 553.5, intensidade: 1 }, { nm: 614.2, intensidade: 0.4 }, { nm: 649.7, intensidade: 0.3 }]
    rotulo_escolha: "No foguete,"
    itens:
      - { id: li, rotulo: "Lítio" }
      - { id: na, rotulo: "Sódio" }
      - { id: cu, rotulo: "Cobre" }
      - { id: ba, rotulo: "Bário" }
    opcoes:
      - { id: sim, texto: "Está presente" }
      - { id: nao, texto: "Não está" }
    resposta: { li: nao, na: sim, cu: sim, ba: nao }
    erros:
      - quando: { item: ba, escolheu: sim }
        mensagem: "Há uma risca do foguete perto de 614 nm, mas é do sódio. Falta a risca mais intensa do bário (554 nm). Um elemento só está presente se **todas** as suas riscas aparecerem."
        conceito_errado: espetro-mistura
      - quando: { item: li, escolheu: sim }
        mensagem: "A risca mais intensa do lítio, a vermelha (671 nm), não aparece no espetro do foguete."
        conceito_errado: espetro-mistura
      - quando: { itens: [na, cu], escolheu: nao }
        mensagem: "O espetro de uma mistura tem as riscas de todos os elementos presentes. Procura as riscas de cada metal no espetro do foguete, na mesma posição."
        conceito_errado: espetro-mistura
    dicas:
      - "Para cada metal, percorre as suas riscas e vê se o foguete tem uma risca exatamente na mesma posição."
      - "Atenção às coincidências: uma risca isolada não chega. Têm de estar lá todas, sobretudo a mais intensa."
    sucesso: "Certo! O foguete tem cobre (verde) e sódio. Se calhar o sódio é uma impureza, e é por isso que o verde sai amarelado."
    resolucao: "Todas as riscas do sódio (569, 589, 590 e 615 nm) e todas as do cobre (511, 515, 522 e 578 nm) aparecem no foguete. Do lítio falta a risca de 671 nm, e do bário faltam quase todas, incluindo a mais intensa (554 nm). A risca de 615 nm parece a de 614 nm do bário, mas é do sódio."

  - tipo: escolha
    titulo: "O lote suspeito"
    enunciado: "Chegou um lote rotulado «carbonato de estrôncio». Para confirmar, a Inês faz um teste de chama e obtém uma chama vermelho-carmim. Um colega diz que o lote pode ser, por engano, carbonato de lítio. Quem tem razão?"
    competencia: q10-eletroes-teste-chama
    visual: { tipo: chama, cor: vermelho-carmim, descricao: "Chama vermelho-carmim", legenda: "Teste de chama do lote rotulado «carbonato de estrôncio»" }
    opcoes:
      - { id: colega, texto: "O colega pode ter razão. O lítio e o estrôncio dão chamas vermelho-carmim muito parecidas. Para decidir, compara-se o espetro de riscas da chama com os dos dois elementos." }
      - { id: confirmado, texto: "A Inês tem razão. Cada elemento tem a sua cor de chama, por isso a cor identifica sempre o elemento." }
      - { id: aniao, texto: "A Inês tem razão. O carbonato de lítio teria outra cor, porque a cor depende do anião." }
      - { id: repetir, texto: "Não se sabe. Para tirar a dúvida, basta repetir o teste com mais amostra e ver se a cor muda." }
    resposta: colega
    erros:
      - quando: { escolheu: confirmado }
        mensagem: "Cada elemento tem o seu espetro, mas a cor que o olho vê junta todas as riscas. Elementos diferentes podem dar cores muito parecidas."
        conceito_errado: limitacoes-teste-chama
      - quando: { escolheu: aniao }
        mensagem: "A cor da chama vem do elemento metálico (do catião), não do anião. O carbonato está nos dois sais."
        conceito_errado: cor-vem-do-catiao
      - quando: { escolheu: repetir }
        mensagem: "Mais amostra dá uma chama mais intensa, mas com a mesma cor. Os dois elementos continuam a parecer iguais."
        conceito_errado: limitacoes-teste-chama
    dicas:
      - "No laboratório, que metais deram chamas vermelhas?"
    sucesso: "Certo! O teste de chama é rápido, mas a cor engana. O espetro de riscas não engana: é a impressão digital do elemento."
    resolucao: "O lítio e o estrôncio dão os dois chamas vermelho-carmim, difíceis de distinguir a olho. A cor da chama não chega para identificar o elemento com segurança. Com um espetroscópio vê-se o espetro de emissão, que é de riscas e próprio de cada elemento. Comparando-o com os espetros do lítio e do estrôncio, fica-se a saber o que há no lote."

revelacao:
  titulo: "A física por trás de cada cor"
---

A cor de um fogo de artifício vem da mesma física que estudas no **teste de chama**:

- A explosão (ou a chama) **excita** os eletrões dos átomos do metal. Quando voltam a níveis de menor energia, **emitem** fotões com energia igual à diferença entre os níveis: E(fotão) = E(inicial) − E(final).
- Os níveis são próprios de cada elemento, e por isso as cores também: estrôncio e lítio dão **vermelho**, sódio **amarelo**, bário e cobre **verde**.
- A cor do sal em pó (luz refletida) não tem nada a ver com a cor da chama (luz emitida).
- Quanto mais azul for a luz, maior é a energia dos fotões. Poucos elementos têm transições com essa energia, e por isso o **azul** é a cor mais difícil.
- A cor engana: elementos diferentes podem dar cores parecidas, e o amarelo do sódio encobre outras cores. O **espetro de riscas** de cada elemento é único, e um espetroscópio identifica os elementos com segurança, mesmo numa mistura.
