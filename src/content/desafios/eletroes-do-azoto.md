---
titulo: "Onde se sentam os eletrões do azoto?"
resumo: "O azoto é 78% do ar que respiras. Descobre como se arrumam os seus 7 eletrões e quantos ficam sozinhos."
ano: 10
dificuldade: 1
minutos: 4
autoria: ia
revisto: true

enunciado: "O azoto (N, *Z* = 7) é o gás mais abundante da atmosfera. Os seus 7 eletrões ocupam orbitais de acordo com regras bem definidas. Vamos arrumá-los."

passos:
  - tipo: escolha
    titulo: "A configuração eletrónica"
    enunciado: "Qual é a configuração eletrónica do átomo de azoto no estado fundamental?"
    competencia: q10-eletroes-configuracao
    opcoes:
      - { id: a, texto: "1s² 2s² 2p³" }
      - { id: b, texto: "1s² 2s² 2p² 3s¹" }
      - { id: c, texto: "1s² 2s¹ 2p⁴" }
      - { id: d, texto: "1s² 2p⁵" }
    resposta: a
    erros:
      - quando: { escolheu: b }
        mensagem: "A orbital 3s tem mais energia do que as 2p. No estado fundamental, os eletrões ocupam primeiro as orbitais de menor energia."
        conceito_errado: principio-construcao
      - quando: { escolheu: [c, d] }
        mensagem: "A orbital 2s tem menos energia do que as 2p, por isso enche primeiro (até 2 eletrões)."
        conceito_errado: principio-construcao
    dicas:
      - "Os eletrões ocupam as orbitais por ordem crescente de energia: 1s, 2s, 2p…"
    sucesso: "Certo! 2 + 2 + 3 = 7 eletrões."
    resolucao: "As orbitais preenchem-se por ordem crescente de energia: 1s (2 eletrões), 2s (2 eletrões) e os 3 restantes nas 2p. Configuração: 1s² 2s² 2p³."

  - tipo: escolha
    titulo: "Os três eletrões 2p"
    enunciado: "Há três orbitais 2p, com a mesma energia. Como se distribuem os 3 eletrões 2p do azoto? (Cada seta é um eletrão; cada caixa é uma orbital.)"
    competencia: q10-eletroes-configuracao
    visual:
      tipo: diagrama-orbitais
      legenda: "Já preenchemos 1s e 2s. As três caixas 2p estão à mesma altura: têm a mesma energia."
      atomos:
        - nome: "N"
          niveis:
            - { rotulo: "1s", caixas: ["↑↓"] }
            - { rotulo: "2s", caixas: ["↑↓"] }
            - { rotulo: "2p", caixas: ["", "", ""] }
    opcoes:
      - { id: a, texto: "[↑↓] [↑] [  ]" }
      - { id: b, texto: "[↑] [↑] [↑]" }
      - { id: c, texto: "[↑↓↑] [  ] [  ]" }
    resposta: b
    erros:
      - quando: { escolheu: a }
        mensagem: "As três orbitais 2p têm a mesma energia (são **degeneradas**). Os eletrões espalham-se por elas antes de emparelhar."
        conceito_errado: maximizacao-desemparelhados
      - quando: { escolheu: c }
        mensagem: "Cada orbital comporta no máximo 2 eletrões (Princípio de Exclusão de Pauli)."
        conceito_errado: principio-pauli
    dicas:
      - "Em orbitais com a mesma energia, o número de eletrões desemparelhados é o maior possível."
    sucesso: "Isso mesmo: um eletrão em cada orbital 2p."
    resolucao: "As três orbitais 2p têm a mesma energia. Os eletrões ocupam-nas primeiro um a um, para haver o maior número possível de eletrões desemparelhados: [↑] [↑] [↑]."

  - tipo: numero
    titulo: "E o oxigénio?"
    enunciado: "O oxigénio (*Z* = 8) tem mais um eletrão do que o azoto. Quantos eletrões desemparelhados tem um átomo de oxigénio no estado fundamental?"
    competencia: q10-eletroes-configuracao
    resposta: { valor: 2, tolerancia: 0, unidade: "eletrões" }
    erros:
      - quando: { entre: [4, 4] }
        mensagem: "4 é o número total de eletrões 2p. Quantos deles ficam emparelhados?"
        conceito_errado: maximizacao-desemparelhados
      - quando: { entre: [3, 3] }
        mensagem: "Há só três orbitais 2p. Onde fica o 4.º eletrão 2p?"
        conceito_errado: maximizacao-desemparelhados
      - quando: { entre: [0, 0] }
        mensagem: "Os eletrões só emparelham quando não há outra orbital 2p livre."
        conceito_errado: maximizacao-desemparelhados
    dicas:
      - "A configuração do oxigénio é 1s² 2s² 2p⁴."
      - "Distribui os 4 eletrões 2p pelas três orbitais: primeiro um em cada, depois emparelha."
    sucesso: "Certo: [↑↓] [↑] [↑], dois eletrões desemparelhados."
    resolucao: "O oxigénio é 1s² 2s² 2p⁴. Os 4 eletrões 2p ficam [↑↓] [↑] [↑]: há 2 eletrões desemparelhados."

revelacao:
  titulo: "Azoto e oxigénio, lado a lado"
  visual:
    tipo: diagrama-orbitais
    legenda: "No azoto, cada orbital 2p tem um eletrão (3 desemparelhados). No oxigénio, o 4.º eletrão 2p tem de emparelhar (2 desemparelhados)."
    atomos:
      - nome: "N"
        niveis:
          - { rotulo: "1s", caixas: ["↑↓"] }
          - { rotulo: "2s", caixas: ["↑↓"] }
          - { rotulo: "2p", caixas: ["↑", "↑", "↑"] }
      - nome: "O"
        niveis:
          - { rotulo: "1s", caixas: ["↑↓"] }
          - { rotulo: "2s", caixas: ["↑↓"] }
          - { rotulo: "2p", caixas: ["↑↓", "↑", "↑"] }
---

O azoto tem configuração **1s² 2s² 2p³**. Os eletrões ocupam primeiro as orbitais de menor energia (Princípio da Construção), cada orbital tem no máximo dois eletrões (Princípio de Exclusão de Pauli) e, em orbitais com a mesma energia, o número de eletrões desemparelhados é o maior possível.

Por isso os três eletrões 2p do azoto ficam um em cada orbital. No oxigénio, o quarto eletrão 2p tem de emparelhar com um deles: ficam **dois** eletrões desemparelhados.
