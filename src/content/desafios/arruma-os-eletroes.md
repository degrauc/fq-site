---
titulo: "Arruma os eletrões: as três regras"
resumo: "Coloca tu os eletrões nas orbitais do carbono, do enxofre e do vanádio. Se quebrares uma regra, o diagrama diz-te qual."
ano: 10
dificuldade: 2
minutos: 7
autoria: ia
revisto: false

enunciado: "No estado fundamental, os eletrões de um átomo não se arrumam ao acaso: seguem três regras. Vais descobri-las a arrumar eletrões. Clica nas caixas para os colocar; quando verificares, se quebrares uma regra, explicamos qual."

passos:
  - tipo: orbitais
    titulo: "O carbono"
    enunciado: "Arruma os 6 eletrões do átomo de carbono no estado fundamental. Cada caixa é uma orbital; cada seta é um eletrão."
    competencia: q10-eletroes-configuracao
    elemento: "Carbono (C), Z = 6"
    eletroes: 6
    niveis:
      - { rotulo: "1s", caixas: 1 }
      - { rotulo: "2s", caixas: 1 }
      - { rotulo: "2p", caixas: 3 }
    dicas:
      - "Começa pelas orbitais de menor energia: as que estão mais em baixo."
      - "As três orbitais 2p têm a mesma energia. Põe um eletrão em cada antes de emparelhar."
    sucesso: "Certo! 1s² 2s² 2p²: os dois eletrões 2p ficam em orbitais diferentes."
    resolucao: "As orbitais enchem por ordem crescente de energia: 1s (2 eletrões), 2s (2 eletrões) e os 2 que faltam na 2p. Como as três orbitais 2p têm a mesma energia, os dois eletrões ficam em orbitais diferentes. Configuração: 1s² 2s² 2p²."

  - tipo: orbitais
    titulo: "O enxofre"
    enunciado: "O enxofre tem 16 eletrões. Já preenchemos as orbitais 1s, 2s e 2p (10 eletrões). Arruma os 6 que faltam."
    competencia: q10-eletroes-configuracao
    elemento: "Enxofre (S), Z = 16"
    eletroes: 16
    niveis:
      - { rotulo: "1s", caixas: 1, dado: true }
      - { rotulo: "2s", caixas: 1, dado: true }
      - { rotulo: "2p", caixas: 3, dado: true }
      - { rotulo: "3s", caixas: 1 }
      - { rotulo: "3p", caixas: 3 }
    dicas:
      - "A 3s tem menos energia do que as 3p: enche primeiro."
      - "Na 3p ficam 4 eletrões: um em cada orbital e, só depois, um par."
    sucesso: "Certo! 1s² 2s² 2p⁶ 3s² 3p⁴: dois eletrões desemparelhados."
    resolucao: "Depois de 1s² 2s² 2p⁶ (10 eletrões), a 3s recebe 2 e as 3p recebem os 4 restantes. Nas três orbitais 3p, primeiro um eletrão em cada e o quarto emparelha: [↑↓] [↑] [↑]. Configuração: 1s² 2s² 2p⁶ 3s² 3p⁴."

  - tipo: orbitais
    titulo: "O vanádio (a armadilha)"
    enunciado: "O vanádio tem 23 eletrões. Já preenchemos até à 3p (18 eletrões). Arruma os 5 que faltam. Repara bem na ordem das orbitais no diagrama."
    competencia: q10-eletroes-configuracao
    elemento: "Vanádio (V), Z = 23"
    eletroes: 23
    niveis:
      - { rotulo: "1s", caixas: 1, dado: true }
      - { rotulo: "2s", caixas: 1, dado: true }
      - { rotulo: "2p", caixas: 3, dado: true }
      - { rotulo: "3s", caixas: 1, dado: true }
      - { rotulo: "3p", caixas: 3, dado: true }
      - { rotulo: "4s", caixas: 1 }
      - { rotulo: "3d", caixas: 5 }
    dicas:
      - "Olha para o diagrama: a 4s está abaixo da 3d. Qual tem menos energia?"
      - "A 4s enche (2 eletrões) antes da 3d. Os 3 que sobram vão para três orbitais 3d diferentes."
    sucesso: "Certo! 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d³: a 4s enche antes da 3d."
    resolucao: "A orbital 4s tem menos energia do que as 3d, por isso recebe primeiro 2 eletrões. Os 3 que sobram vão para as 3d, um em cada orbital: [↑] [↑] [↑] [ ] [ ]. Configuração: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d³."

revelacao:
  titulo: "O vanádio, arrumado"
  visual:
    tipo: diagrama-orbitais
    legenda: "A 4s está abaixo da 3d: tem menos energia e enche primeiro. Nas 3d, os 3 eletrões ficam em orbitais diferentes."
    atomos:
      - nome: "V"
        niveis:
          - { rotulo: "1s", caixas: ["↑↓"] }
          - { rotulo: "2s", caixas: ["↑↓"] }
          - { rotulo: "2p", caixas: ["↑↓", "↑↓", "↑↓"] }
          - { rotulo: "3s", caixas: ["↑↓"] }
          - { rotulo: "3p", caixas: ["↑↓", "↑↓", "↑↓"] }
          - { rotulo: "4s", caixas: ["↑↓"] }
          - { rotulo: "3d", caixas: ["↑", "↑", "↑", "", ""] }
---

Arrumaste os eletrões com as três regras do estado fundamental:

- **Princípio da Construção:** as orbitais enchem por ordem crescente de energia. Atenção à armadilha: a **4s tem menos energia do que a 3d**, por isso enche primeiro.
- **Princípio de Exclusão de Pauli:** cada orbital tem, no máximo, **dois eletrões**, e com **spins opostos** (↑↓). Nunca ↑↑.
- **Maximização do número de eletrões desemparelhados:** em orbitais com a mesma energia (as três 2p, as cinco 3d…), os eletrões ficam **primeiro um em cada** e só depois emparelham.
