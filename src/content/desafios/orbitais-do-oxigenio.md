---
titulo: "Orbitais do Oxigénio"
resumo: "Identifica as orbitais ocupadas do oxigénio e descobre porque é que cinco orbitais dão só três picos no espetro."
ano: 10
dificuldade: 2
minutos: 6
autoria: pessoa
revisto: true

passos:
  - tipo: associar
    titulo: "Identifica cada orbital"
    enunciado: "Usa a forma, a orientação em relação aos eixos e o tamanho. As figuras estão todas à mesma escala. Cada orbital aparece uma só vez."
    competencia: q10-eletroes-orbitais
    rotulo_escolha: "Orbital"
    itens:
      - { id: A, rotulo: "Fig. A", visual: { tipo: orbital, orbital: 2py } }
      - { id: B, rotulo: "Fig. B", visual: { tipo: orbital, orbital: 1s } }
      - { id: C, rotulo: "Fig. C", visual: { tipo: orbital, orbital: 2pz } }
      - { id: D, rotulo: "Fig. D", visual: { tipo: orbital, orbital: 2s } }
      - { id: E, rotulo: "Fig. E", visual: { tipo: orbital, orbital: 2px } }
    opcoes:
      - { id: 1s, texto: "1s" }
      - { id: 2s, texto: "2s" }
      - { id: 2px, texto: "2p (eixo x)" }
      - { id: 2py, texto: "2p (eixo y)" }
      - { id: 2pz, texto: "2p (eixo z)" }
    resposta: { A: 2py, B: 1s, C: 2pz, D: 2s, E: 2px }
    erros:
      - quando: { itens: [B, D], escolheu: [1s, 2s] }
        mensagem: "Repara no tamanho. As figuras estão todas à mesma escala, e quanto maior o nível *n*, maior a orbital."
        conceito_errado: tamanho-orbital-nivel
      - quando: { itens: [A, C, E], escolheu: [2px, 2py, 2pz] }
        mensagem: "Uma orbital p é alongada ao longo de um eixo. Vê para que eixo apontam os dois lóbulos."
        conceito_errado: orientacao-orbitais-p
      - quando: { itens: [B, D], escolheu: [2px, 2py, 2pz] }
        mensagem: "As orbitais s são esféricas; as p têm dois lóbulos ao longo de um eixo."
        conceito_errado: forma-orbitais
      - quando: { itens: [A, C, E], escolheu: [1s, 2s] }
        mensagem: "As orbitais s são esféricas; as p têm dois lóbulos ao longo de um eixo."
        conceito_errado: forma-orbitais
    sucesso: "Muito bem! Agora, as energias de remoção."
    resolucao: "As orbitais s são esféricas: a mais pequena é a 1s (Fig. B) e a maior é a 2s (Fig. D). As orbitais p têm dois lóbulos ao longo de um eixo: Fig. A → 2p (eixo y), Fig. C → 2p (eixo z), Fig. E → 2p (eixo x)."

  - tipo: associar
    titulo: "Energia de remoção eletrónica"
    enunciado: "Obteve-se o espetro fotoeletrónico do oxigénio (*Z* = 8) no estado fundamental. Indica, para cada orbital, a energia de remoção dos seus eletrões."
    competencia: q10-eletroes-energia-remocao
    dados:
      titulo: "Valores medidos · MJ mol⁻¹"
      valores: ["52,6", "3,12", "1,31"]
      nota: "Foram medidos apenas três valores."
    rotulo_escolha: "Energia de remoção"
    itens:
      - { id: 2py, rotulo: "2p (eixo y)", visual: { tipo: orbital, orbital: 2py } }
      - { id: 1s, rotulo: "1s", visual: { tipo: orbital, orbital: 1s } }
      - { id: 2pz, rotulo: "2p (eixo z)", visual: { tipo: orbital, orbital: 2pz } }
      - { id: 2s, rotulo: "2s", visual: { tipo: orbital, orbital: 2s } }
      - { id: 2px, rotulo: "2p (eixo x)", visual: { tipo: orbital, orbital: 2px } }
    opcoes:
      - { id: e52, texto: "52,6 MJ mol⁻¹" }
      - { id: e3, texto: "3,12 MJ mol⁻¹" }
      - { id: e1, texto: "1,31 MJ mol⁻¹" }
      - { id: vazia, texto: "Vazia: não tem eletrões" }
    resposta: { 1s: e52, 2s: e3, 2px: e1, 2py: e1, 2pz: e1 }
    erros:
      - quando: { diferentes: [2px, 2py, 2pz] }
        mensagem: "As três orbitais 2p não têm todas o mesmo valor. Que diferença há entre elas, além da orientação? Se só muda a direção, muda a energia?"
        conceito_errado: degenerescencia
      - quando: { item: 1s }
        mensagem: "Os eletrões mais perto do núcleo estão mais presos. Qual destas orbitais está mais perto do núcleo?"
        conceito_errado: energia-distancia-nucleo
      - quando: { item: 2s, escolheu: e1 }
        mensagem: "No mesmo nível, os eletrões 2s estão mais presos do que os 2p."
        conceito_errado: energia-subniveis
      - quando: { itens: [2px, 2py, 2pz], escolheu: e3 }
        mensagem: "No mesmo nível, os eletrões 2s estão mais presos do que os 2p."
        conceito_errado: energia-subniveis
      - quando: { itens: [2px, 2py, 2pz], escolheu: vazia }
        mensagem: "O oxigénio tem 4 eletrões 2p. Os eletrões distribuem-se pelas orbitais degeneradas antes de emparelhar, por isso nenhuma das três orbitais 2p fica vazia."
        conceito_errado: maximizacao-desemparelhados
    dicas:
      - "Há cinco orbitais ocupadas e só três valores medidos. Então algumas orbitais têm de partilhar o mesmo valor. Quais?"
      - "Quanto mais perto do núcleo, maior a energia de remoção."
      - "O oxigénio tem 4 eletrões 2p e há três orbitais 2p. Fica alguma vazia?"
    sucesso: "Muito bem! Cinco orbitais ocupadas, mas apenas três valores de energia."
    resolucao: "Os eletrões 1s, os mais próximos do núcleo, são os mais difíceis de remover: 52,6 MJ mol⁻¹. Seguem-se os 2s: 3,12 MJ mol⁻¹. As três orbitais 2p são degeneradas (têm a mesma energia), por isso partilham o valor mais baixo: 1,31 MJ mol⁻¹. Nenhuma fica vazia: os 4 eletrões 2p distribuem-se pelas três."

revelacao:
  titulo: "O espetro fotoeletrónico do oxigénio"
  visual:
    tipo: espectro-fotoeletronico
    descricao: "Espetro fotoeletrónico do oxigénio com três picos: 2p a 1,31, 2s a 3,12 e 1s a 52,6 MJ por mole"
    picos:
      - { energia: 1.31, eletroes: 4, rotulo: "2p" }
      - { energia: 3.12, eletroes: 2, rotulo: "2s" }
      - { energia: 52.6, eletroes: 2, rotulo: "1s" }
---

Isto é o espetro fotoeletrónico do oxigénio. As orbitais 2p<sub>x</sub>, 2p<sub>y</sub> e 2p<sub>z</sub> são **degeneradas**: têm a mesma energia e só diferem na orientação. Por isso não dão três picos, mas um só, com a altura dos 4 eletrões que lá estão.
