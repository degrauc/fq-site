---
titulo: "Três diagramas, três erros"
resumo: "Três alunos tentaram arrumar os eletrões do carbono e cada um quebrou uma regra diferente. Descobre qual."
ano: 10
dificuldade: 1
minutos: 5
autoria: ia
revisto: false

enunciado: "O carbono (*Z* = 6) tem configuração 1s² 2s² 2p² no estado fundamental. Três alunos desenharam o diagrama de orbitais, mas nenhum acertou."

passos:
  - tipo: associar
    titulo: "Que regra foi quebrada?"
    enunciado: "Cada diagrama quebra exatamente uma regra. Indica qual."
    competencia: q10-eletroes-configuracao
    rotulo_escolha: "Regra quebrada"
    itens:
      - id: A
        rotulo: "Diagrama A"
        visual:
          tipo: diagrama-orbitais
          atomos:
            - nome: "C"
              niveis:
                - { rotulo: "1s", caixas: ["↑↑"] }
                - { rotulo: "2s", caixas: ["↑↓"] }
                - { rotulo: "2p", caixas: ["↑", "↑", ""] }
      - id: B
        rotulo: "Diagrama B"
        visual:
          tipo: diagrama-orbitais
          atomos:
            - nome: "C"
              niveis:
                - { rotulo: "1s", caixas: ["↑↓"] }
                - { rotulo: "2s", caixas: ["↑"] }
                - { rotulo: "2p", caixas: ["↑", "↑", "↑"] }
      - id: C
        rotulo: "Diagrama C"
        visual:
          tipo: diagrama-orbitais
          atomos:
            - nome: "C"
              niveis:
                - { rotulo: "1s", caixas: ["↑↓"] }
                - { rotulo: "2s", caixas: ["↑↓"] }
                - { rotulo: "2p", caixas: ["↑↓", "", ""] }
    opcoes:
      - { id: pauli, texto: "Princípio de Exclusão de Pauli" }
      - { id: construcao, texto: "Princípio da Construção" }
      - { id: maximizacao, texto: "Maximização de eletrões desemparelhados" }
    resposta: { A: pauli, B: construcao, C: maximizacao }
    erros:
      - quando: { item: A }
        mensagem: "Repara na orbital 1s do diagrama A: tem dois eletrões com o mesmo spin (↑↑). Dois eletrões na mesma orbital têm de ter spins opostos."
        conceito_errado: principio-pauli
      - quando: { item: B }
        mensagem: "No diagrama B, a 2s tem só um eletrão e a 2p já tem três. A 2s, de menor energia, devia encher primeiro."
        conceito_errado: principio-construcao
      - quando: { item: C }
        mensagem: "No diagrama C, os dois eletrões 2p estão na mesma orbital e as outras duas estão vazias. Em orbitais com a mesma energia, os eletrões ficam primeiro um em cada."
        conceito_errado: maximizacao-desemparelhados
    dicas:
      - "Procura em cada diagrama: duas setas iguais na mesma caixa? Uma caixa de baixo por encher? Um par ao lado de uma caixa vazia com a mesma energia?"
    sucesso: "Muito bem! Encontraste os três erros."
    resolucao: "A tem ↑↑ na 1s: dois eletrões com o mesmo spin na mesma orbital violam o Princípio de Exclusão de Pauli. B tem a 2s por encher e eletrões na 2p: viola o Princípio da Construção. C tem um par numa orbital 2p e as outras duas vazias: viola a maximização do número de eletrões desemparelhados."

  - tipo: numero
    titulo: "Agora tu: o silício"
    enunciado: "O silício (*Z* = 14) está por baixo do carbono na Tabela Periódica. Quantos eletrões desemparelhados tem o átomo de silício no estado fundamental?"
    competencia: q10-eletroes-configuracao
    resposta: { valor: 2, tolerancia: 0, unidade: "eletrões" }
    erros:
      - quando: { entre: [0, 0] }
        mensagem: "Os dois eletrões 3p não emparelham: há três orbitais 3p com a mesma energia, por isso ficam em orbitais diferentes."
        conceito_errado: maximizacao-desemparelhados
      - quando: { entre: [4, 4] }
        mensagem: "Isso seria 3s¹ 3p³. Mas a 3s, de menor energia, enche primeiro: fica com 2 eletrões."
        conceito_errado: principio-construcao
    dicas:
      - "Escreve a configuração: são 14 eletrões, pela ordem 1s, 2s, 2p, 3s, 3p."
      - "1s² 2s² 2p⁶ 3s² 3p². Quantos eletrões ficam sozinhos nas três orbitais 3p?"
    sucesso: "Certo! 3p²: dois eletrões em orbitais diferentes, tal como no carbono (2p²)."
    resolucao: "Configuração do silício: 1s² 2s² 2p⁶ 3s² 3p². Os dois eletrões 3p ficam em orbitais diferentes, [↑] [↑] [ ], por isso há 2 eletrões desemparelhados. É a mesma arrumação de valência do carbono, que está no mesmo grupo."

  - tipo: escolha
    titulo: "Quem tem três sozinhos?"
    enunciado: "Qual destes átomos tem **três** eletrões desemparelhados no estado fundamental?"
    competencia: q10-eletroes-configuracao
    opcoes:
      - { id: c, texto: "Carbono (Z = 6)" }
      - { id: n, texto: "Azoto (Z = 7)" }
      - { id: o, texto: "Oxigénio (Z = 8)" }
      - { id: ne, texto: "Néon (Z = 10)" }
    resposta: n
    erros:
      - quando: { escolheu: c }
        mensagem: "O carbono é 2p²: só tem dois eletrões 2p, logo dois desemparelhados."
        conceito_errado: maximizacao-desemparelhados
      - quando: { escolheu: o }
        mensagem: "O oxigénio é 2p⁴: o quarto eletrão 2p tem de emparelhar, por isso só ficam dois desemparelhados."
        conceito_errado: maximizacao-desemparelhados
      - quando: { escolheu: ne }
        mensagem: "O néon é 2p⁶: as três orbitais 2p estão cheias, não há eletrões desemparelhados."
        conceito_errado: maximizacao-desemparelhados
    sucesso: "Isso mesmo: 2p³, um eletrão em cada orbital 2p."
    resolucao: "O azoto é 1s² 2s² 2p³: os três eletrões 2p ficam um em cada orbital, [↑] [↑] [↑]. O carbono (2p²) e o oxigénio (2p⁴) têm dois desemparelhados; o néon (2p⁶) não tem nenhum."
---

Os três diagramas mostram as três regras que decidem como se arrumam os eletrões no estado fundamental:

- **Pauli** (diagrama A): no máximo dois eletrões por orbital, com spins opostos.
- **Construção** (diagrama B): as orbitais enchem por ordem crescente de energia.
- **Maximização dos eletrões desemparelhados** (diagrama C): em orbitais com a mesma energia, primeiro um eletrão em cada.

Com estas regras consegues prever quantos eletrões ficam desemparelhados: 2 no carbono e no silício, 3 no azoto, 0 no néon.
