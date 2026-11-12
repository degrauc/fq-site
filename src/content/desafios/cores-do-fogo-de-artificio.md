---
titulo: "As cores do fogo de artifício"
resumo: "Origem da cor nos fogos de artifício, energia dos fotões e análise de espetros de emissão. O teste de chama e as suas limitações."
ano: 10
dificuldade: 3
minutos: 12
autoria: ia
revisto: false
notas_internas: "Nível exame. Contexto da AL do teste de chama (q10-eletroes-teste-chama), com espetros e energia dos fotões. Espetros simplificados: só as riscas visíveis mais intensas (valores reais aproximados, em nm). Linguagem no registo dos exames nacionais."

enunciado: "As cores dos fogos de artifício devem-se à presença de sais de diferentes elementos metálicos. Durante a explosão, os átomos desses elementos recebem energia e emitem radiação, parte da qual na região do visível. A cor observada é característica de cada elemento. O mesmo fenómeno está na base do teste de chama, uma técnica laboratorial que permite identificar elementos químicos em amostras de sais."

passos:
  - tipo: escolha
    titulo: "Origem da cor"
    enunciado: "O nitrato de estrôncio, Sr(NO₃)₂, utilizado para obter a cor vermelha, é um sólido **branco**. Por sua vez, o sulfato de cobre(II), um sólido **azul**, confere à chama uma cor **verde**. Selecione a opção que explica corretamente a cor observada na chama."
    competencia: q10-eletroes-teste-chama
    opcoes:
      - { id: emissao, texto: "Os eletrões dos átomos do elemento metálico, excitados pela energia fornecida, emitem radiação característica desse elemento ao regressarem a níveis de menor energia." }
      - { id: reage, texto: "Durante a explosão, o sal reage e origina uma nova substância, e a cor observada na chama é a cor característica dessa nova substância." }
      - { id: absorve, texto: "O sal absorve parte da radiação emitida durante a explosão, e a cor observada na chama corresponde à radiação que não é absorvida pelo sal." }
      - { id: quente, texto: "A cor observada na chama depende apenas da temperatura atingida pelo sal durante a explosão, e não do elemento metálico que o constitui." }
    resposta: emissao
    erros:
      - quando: { escolheu: reage }
        mensagem: "Diferentes sais do mesmo elemento metálico conferem à chama a mesma cor. A cor é, portanto, característica do **elemento**, e não de uma substância formada na explosão."
        conceito_errado: cor-vem-do-catiao
      - quando: { escolheu: absorve }
        mensagem: "Esta opção descreve a cor de um sólido iluminado (radiação refletida). Na chama, a radiação observada é **emitida** pelos átomos excitados."
        conceito_errado: cor-substancia-vs-emissao
      - quando: { escolheu: quente }
        mensagem: "Se a cor dependesse apenas da temperatura, sais de elementos diferentes, à mesma temperatura, emitiriam radiação da mesma cor. A cor depende dos níveis de energia de cada elemento."
        conceito_errado: cor-substancia-vs-emissao
    dicas:
      - "Distinga a radiação refletida por um sólido da radiação emitida por átomos excitados."
    sucesso: "Correto. A cor do sólido resulta da radiação refletida, e a cor da chama resulta da radiação emitida."
    resolucao: "A cor de um sólido resulta da radiação que este reflete e não se relaciona com a radiação que os seus átomos emitem quando excitados. Na explosão, tal como na chama do teste de chama, a energia fornecida excita eletrões dos átomos do elemento metálico. Na desexcitação, são emitidos fotões cujas energias correspondem a diferenças entre níveis de energia característicos do elemento. Por isso, os sais de estrôncio conferem sempre à chama a cor vermelha e os de cobre a cor verde, independentemente da cor do sólido."

  - tipo: associar
    titulo: "Radiação vermelha e radiação azul"
    enunciado: "Num espetáculo de fogo de artifício, observam-se explosões de cor vermelha e de cor azul. Compare a radiação vermelha com a radiação azul, que se propagam no ar, quanto a cada uma das grandezas indicadas."
    competencia: q10-eletroes-fotoes
    visual:
      tipo: fogo-artificio
      descricao: "Céu noturno com duas explosões de fogo de artifício: uma vermelha e uma azul."
      explosoes: [{ cor: vermelho }, { cor: azul }]
    apresentacao: tabela
    rotulo_escolha: "Grandeza"
    itens:
      - { id: energia, rotulo: "Energia dos fotões" }
      - { id: frequencia, rotulo: "Frequência" }
      - { id: comprimento, rotulo: "Comprimento de onda" }
      - { id: velocidade, rotulo: "Velocidade de propagação" }
    opcoes:
      - { id: vermelha, texto: "Maior na vermelha" }
      - { id: igual, texto: "Igual" }
      - { id: azul, texto: "Maior na azul" }
    resposta: { energia: azul, frequencia: azul, comprimento: vermelha, velocidade: igual }
    erros:
      - quando: { itens: [energia, frequencia], escolheu: vermelha }
        mensagem: "Na região do visível, a frequência da radiação, e a energia dos respetivos fotões, aumenta do vermelho para o violeta."
        conceito_errado: energia-cor-fotao
      - quando: { item: comprimento, escolheu: azul }
        mensagem: "Num mesmo meio, o comprimento de onda é inversamente proporcional à frequência (λ = v / f). A radiação de maior frequência tem **menor** comprimento de onda."
        conceito_errado: relacao-v-f-lambda
      - quando: { item: velocidade, escolheu: [vermelha, azul] }
        mensagem: "A velocidade de propagação depende do meio, e não da cor. No ar, todas as radiações visíveis se propagam praticamente com a mesma velocidade."
        conceito_errado: velocidade-luz-cores
      - quando: { diferentes: [energia, frequencia] }
        mensagem: "A energia de um fotão é diretamente proporcional à frequência da radiação (E = h f). As duas grandezas variam no mesmo sentido."
        conceito_errado: energia-cor-fotao
    dicas:
      - "A energia de um fotão é diretamente proporcional à frequência da radiação: E = h f."
      - "Num mesmo meio, v = λ f, com v igual para todas as cores."
    sucesso: "Correto. A radiação azul tem maior frequência e fotões de maior energia, mas menor comprimento de onda. No ar, as duas propagam-se com a mesma velocidade."
    resolucao: "Na região do visível, a frequência aumenta do vermelho para o violeta, pelo que a radiação azul tem maior frequência. Como E = h f, os fotões da radiação azul têm também maior energia. A velocidade de propagação depende do meio, e não da frequência: no ar, as duas radiações propagam-se com a mesma velocidade. Como v = λ f, a radiação de maior frequência (azul) tem menor comprimento de onda, ou seja, o comprimento de onda é maior na radiação vermelha."

  - tipo: numero
    titulo: "Transição eletrónica no sódio"
    enunciado: "A presença de sódio, mesmo como impureza, confere à chama uma cor amarela intensa, que pode mascarar outras cores. Na tabela apresentam-se os valores de energia de dois níveis do eletrão de valência do átomo de sódio. Calcule a energia do fotão emitido na transição do eletrão do nível excitado para o estado fundamental. Apresente o resultado em 10⁻¹⁹ J."
    competencia: q10-eletroes-espectro-hidrogenio
    dados:
      titulo: "Energia do eletrão de valência do átomo de sódio"
      valores:
        - "Nível excitado: −4,86 × 10⁻¹⁹ J"
        - "Estado fundamental: −8,23 × 10⁻¹⁹ J"
    resposta: { valor: 3.37, tolerancia: 0.02, unidade: "× 10⁻¹⁹ J" }
    erros:
      - quando: { entre: [-3.40, -3.34] }
        mensagem: "O módulo está correto, mas o sinal não. A energia de um fotão é sempre positiva: corresponde à energia perdida pelo eletrão na transição."
        conceito_errado: diferenca-niveis
      - quando: { entre: [13.0, 13.2] }
        mensagem: "A energia do fotão emitido é igual à **diferença** entre as energias dos dois níveis, e não à sua soma."
        conceito_errado: diferenca-niveis
      - quando: { entre: [4.85, 4.87] }
        mensagem: "Esse é o módulo da energia de um dos níveis. A energia do fotão é igual à diferença entre as energias dos dois níveis."
        conceito_errado: diferenca-niveis
      - quando: { entre: [8.22, 8.24] }
        mensagem: "Esse valor corresponde à energia de remoção do eletrão no estado fundamental. Nesta transição, o eletrão não é removido do átomo."
        conceito_errado: excitar-vs-ionizar
    dicas:
      - "Na desexcitação, a energia perdida pelo eletrão é emitida sob a forma de um fotão."
      - "E(fotão) = E(nível excitado) − E(estado fundamental)"
    sucesso: "Correto: E = 3,37 × 10⁻¹⁹ J, que corresponde à radiação amarela do sódio (589 nm)."
    resolucao: "Na transição do nível excitado para o estado fundamental, o eletrão perde energia, que é emitida sob a forma de um fotão: E(fotão) = −4,86 × 10⁻¹⁹ − (−8,23 × 10⁻¹⁹) = 3,37 × 10⁻¹⁹ J. Este fotão corresponde à radiação amarela característica do sódio."

  - tipo: associar
    titulo: "Análise espetral"
    enunciado: "Para identificar os elementos metálicos presentes num dispositivo pirotécnico de composição desconhecida, analisou-se a radiação por ele emitida com um espetroscópio. Na figura apresentam-se, à mesma escala, o espetro de emissão obtido e os espetros de emissão do lítio, do sódio, do cobre e do bário. Indique, para cada elemento, se está presente no dispositivo."
    competencia: q10-eletroes-espectros-elementos
    visual:
      tipo: espetro-riscas
      descricao: "Espetros de emissão, na mesma escala de 400 a 700 nm. Dispositivo: riscas a 511, 515, 522, 569, 578, 589, 590 e 615 nm. Lítio: 460, 610 e 671 nm. Sódio: 569, 589, 590 e 615 nm. Cobre: 511, 515, 522 e 578 nm. Bário: 455, 493, 554, 614 e 650 nm."
      legenda: "Espetros simplificados: apresentam-se apenas as riscas mais intensas na região do visível."
      espetros:
        - nome: "Dispositivo"
          riscas: [{ nm: 510.5, intensidade: 0.8 }, { nm: 515.3, intensidade: 0.9 }, { nm: 521.8, intensidade: 1 }, { nm: 568.8, intensidade: 0.3 }, { nm: 578.2, intensidade: 0.5 }, { nm: 589.0, intensidade: 1 }, { nm: 589.6, intensidade: 1 }, { nm: 615.4, intensidade: 0.3 }]
        - nome: "Lítio"
          riscas: [{ nm: 460.3, intensidade: 0.3 }, { nm: 610.4, intensidade: 0.45 }, { nm: 670.8, intensidade: 1 }]
        - nome: "Sódio"
          riscas: [{ nm: 568.8, intensidade: 0.3 }, { nm: 589.0, intensidade: 1 }, { nm: 589.6, intensidade: 1 }, { nm: 615.4, intensidade: 0.3 }]
        - nome: "Cobre"
          riscas: [{ nm: 510.5, intensidade: 0.8 }, { nm: 515.3, intensidade: 0.9 }, { nm: 521.8, intensidade: 1 }, { nm: 578.2, intensidade: 0.5 }]
        - nome: "Bário"
          riscas: [{ nm: 455.4, intensidade: 0.7 }, { nm: 493.4, intensidade: 0.5 }, { nm: 553.5, intensidade: 1 }, { nm: 614.2, intensidade: 0.4 }, { nm: 649.7, intensidade: 0.3 }]
    rotulo_escolha: "No dispositivo, o elemento"
    itens:
      - { id: li, rotulo: "Lítio" }
      - { id: na, rotulo: "Sódio" }
      - { id: cu, rotulo: "Cobre" }
      - { id: ba, rotulo: "Bário" }
    opcoes:
      - { id: sim, texto: "Está presente" }
      - { id: nao, texto: "Não está presente" }
    resposta: { li: nao, na: sim, cu: sim, ba: nao }
    erros:
      - quando: { item: ba, escolheu: sim }
        mensagem: "A risca do dispositivo próxima de 614 nm pertence ao espetro do sódio. No espetro do dispositivo não surge a risca mais intensa do bário (554 nm). Um elemento só está presente se **todas** as riscas do seu espetro surgirem no espetro da amostra."
        conceito_errado: espetro-mistura
      - quando: { item: li, escolheu: sim }
        mensagem: "A risca mais intensa do espetro do lítio (671 nm) não surge no espetro do dispositivo."
        conceito_errado: espetro-mistura
      - quando: { itens: [na, cu], escolheu: nao }
        mensagem: "O espetro de emissão de uma mistura contém as riscas dos espetros de todos os elementos presentes. Compare a posição de cada risca."
        conceito_errado: espetro-mistura
    dicas:
      - "Verifique, para cada elemento, se todas as riscas do seu espetro surgem, na mesma posição, no espetro do dispositivo."
      - "A coincidência de uma única risca não é suficiente para concluir que um elemento está presente."
    sucesso: "Correto. O dispositivo contém cobre e sódio. A presença de sódio, possivelmente como impureza, pode alterar a cor verde pretendida."
    resolucao: "Todas as riscas dos espetros do sódio (569, 589, 590 e 615 nm) e do cobre (511, 515, 522 e 578 nm) surgem no espetro do dispositivo, pelo que estes elementos estão presentes. A risca de 671 nm do lítio não surge, e do espetro do bário falta a maioria das riscas, incluindo a mais intensa (554 nm). A risca de 615 nm do dispositivo pertence ao espetro do sódio, e não ao do bário (614 nm)."

  - tipo: escolha
    titulo: "Limitações do teste de chama"
    enunciado: "No controlo de qualidade de um lote de reagente rotulado «carbonato de estrôncio», realizou-se um teste de chama e observou-se uma chama de cor vermelho-carmim. Foi levantada a hipótese de o reagente ser, por engano, carbonato de lítio. Selecione a opção que avalia corretamente esta hipótese."
    competencia: q10-eletroes-teste-chama
    visual: { tipo: chama, cor: vermelho-carmim, descricao: "Chama de cor vermelho-carmim", legenda: "Teste de chama de uma amostra do lote" }
    opcoes:
      - { id: espetro, texto: "A hipótese não pode ser excluída, uma vez que o lítio e o estrôncio conferem à chama cores semelhantes. A identificação requer a comparação do espetro de emissão da amostra com os espetros dos dois elementos." }
      - { id: confirmado, texto: "A hipótese deve ser excluída, uma vez que a cor da chama permite identificar inequivocamente o elemento presente." }
      - { id: aniao, texto: "A hipótese deve ser excluída, uma vez que a cor da chama é determinada pelo anião carbonato." }
      - { id: repetir, texto: "A hipótese pode ser testada repetindo o ensaio com uma maior quantidade de amostra, o que permite distinguir as cores das chamas dos dois elementos." }
    resposta: espetro
    erros:
      - quando: { escolheu: confirmado }
        mensagem: "Cada elemento tem um espetro de emissão característico, mas a cor observada a olho nu resulta da sobreposição das várias radiações emitidas. Elementos diferentes podem conferir à chama cores semelhantes."
        conceito_errado: limitacoes-teste-chama
      - quando: { escolheu: aniao }
        mensagem: "A cor da chama é característica do elemento metálico, e não do anião. Além disso, o anião carbonato existe nos dois sais."
        conceito_errado: cor-vem-do-catiao
      - quando: { escolheu: repetir }
        mensagem: "Aumentar a quantidade de amostra torna a cor mais intensa, mas não altera a cor observada. As cores das chamas dos dois elementos continuam a ser semelhantes."
        conceito_errado: limitacoes-teste-chama
    dicas:
      - "Considere os resultados do teste de chama para os sais de lítio e de estrôncio."
    sucesso: "Correto. A cor da chama nem sempre permite identificar o elemento. O espetro de emissão é característico de cada elemento."
    resolucao: "O lítio e o estrôncio conferem à chama cores vermelho-carmim semelhantes, pelo que o teste de chama não permite distinguir os dois elementos. A identificação inequívoca requer a observação do espetro de emissão com um espetroscópio e a sua comparação com os espetros de emissão do lítio e do estrôncio, dado que o espetro de riscas é característico de cada elemento."

revelacao:
  titulo: "Síntese"
---

A cor dos fogos de artifício e a cor observada no **teste de chama** têm a mesma origem:

- A energia fornecida (pela explosão ou pela chama) provoca a **excitação** de eletrões dos átomos do elemento metálico. Na **desexcitação**, são emitidos fotões cuja energia é igual à diferença de energia entre os níveis envolvidos.
- Como os níveis de energia são característicos de cada elemento, a radiação emitida também o é. O estrôncio e o lítio conferem à chama a cor vermelha, o sódio a cor amarela e o bário e o cobre a cor verde.
- A cor de um sólido resulta da radiação que este reflete e não está relacionada com a cor da chama.
- Na região do visível, a energia dos fotões aumenta do vermelho para o violeta.
- **Limitações do teste de chama:** elementos diferentes podem conferir à chama cores semelhantes, e a emissão intensa do sódio pode mascarar a de outros elementos. A análise do **espetro de emissão**, característico de cada elemento, permite uma identificação inequívoca, mesmo em misturas.
