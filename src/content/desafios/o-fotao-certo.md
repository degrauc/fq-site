---
titulo: "O fotão certo"
resumo: "Escolhe a energia de cada fotão e vê o que acontece ao eletrão do hidrogénio: sobe de nível, sai do átomo ou fica onde está."
ano: 10
dificuldade: 3
minutos: 10
autoria: ia
revisto: false
notas_internas: "Nível exame / difícil."

enunciado: "No átomo de hidrogénio, o eletrão só pode ter certos valores de energia: Eₙ = −2,18 × 10⁻¹⁸ / n² J. Um fotão pode excitar o eletrão, removê-lo do átomo, ou não fazer nada. Tudo depende da sua energia."
dados:
  titulo: "Níveis de energia do hidrogénio (× 10⁻¹⁸ J)"
  valores:
    - "E₁ = −2,18"
    - "E₂ = −0,545"
    - "E₃ = −0,242"
    - "E₄ = −0,136"
    - "E∞ = 0"

passos:
  - tipo: fotao
    titulo: "Subir ao nível 3"
    enunciado: "O eletrão está no estado fundamental (n = 1). Escolhe a energia do fotão que o leva para o nível n = 3. Arrasta o controlo ou escreve o valor; ao verificar, vês o que esse fotão faz."
    competencia: q10-eletroes-espectro-hidrogenio
    niveis:
      - { n: 1, energia: -2.18 }
      - { n: 2, energia: -0.545 }
      - { n: 3, energia: -0.242 }
      - { n: 4, energia: -0.136 }
    inicial: 1
    max: 2.6
    objetivo: { tipo: excitar, para: 3 }
    erros:
      - quando: { entre: [0.23, 0.25] }
        mensagem: "Isso é o valor da energia do nível 3. O fotão tem de fornecer a **diferença** entre o nível 3 e o nível 1."
        conceito_errado: diferenca-niveis
      - quando: { entre: [1.62, 1.65] }
        mensagem: "Essa energia leva o eletrão só até ao nível 2."
        conceito_errado: diferenca-niveis
      - quando: { entre: [2.03, 2.06] }
        mensagem: "Essa energia leva o eletrão até ao nível 4: passaste do nível 3."
        conceito_errado: diferenca-niveis
      - quando: { entre: [2.17, 2.6] }
        mensagem: "Com essa energia o eletrão é removido do átomo. Para o excitar até n = 3 é preciso menos energia."
        conceito_errado: excitar-vs-ionizar
    dicas:
      - "A energia do fotão absorvido é igual à diferença de energia entre os dois níveis."
      - "E(fotão) = E₃ − E₁ = −0,242 − (−2,18)"
    sucesso: "Certo! E(fotão) = E₃ − E₁ ≈ 1,94 × 10⁻¹⁸ J."
    resolucao: "Para o eletrão passar de n = 1 para n = 3, o fotão tem de ter exatamente a diferença de energia entre os dois níveis: E = E₃ − E₁ = −0,242 − (−2,18) = 1,938 × 10⁻¹⁸ J."

  - tipo: escolha
    titulo: "Um fotão que não encaixa"
    enunciado: "Um fotão de 1,80 × 10⁻¹⁸ J incide num átomo de hidrogénio no estado fundamental. O que acontece?"
    competencia: q10-eletroes-espectro-hidrogenio
    opcoes:
      - { id: nada, texto: "O fotão não é absorvido: a sua energia não corresponde a nenhuma transição e não chega para remover o eletrão." }
      - { id: entre, texto: "O fotão é absorvido e o eletrão fica com uma energia entre a do nível 2 e a do nível 3." }
      - { id: n2, texto: "O fotão é absorvido: o eletrão passa para o nível 2 e o resto da energia é libertado." }
      - { id: remove, texto: "O fotão remove o eletrão do átomo." }
    resposta: nada
    erros:
      - quando: { escolheu: entre }
        mensagem: "A energia do eletrão é quantizada: só pode ter os valores dos níveis. Não existe \"entre níveis\"."
        conceito_errado: quantizacao-energia
      - quando: { escolheu: n2 }
        mensagem: "Um fotão só é absorvido se a sua energia for **exatamente** a diferença entre dois níveis. Não é absorvido \"em parte\"."
        conceito_errado: quantizacao-energia
      - quando: { escolheu: remove }
        mensagem: "Para remover o eletrão do estado fundamental são precisos 2,18 × 10⁻¹⁸ J. 1,80 não chega."
        conceito_errado: excitar-vs-ionizar
    dicas:
      - "Calcula as diferenças E₂ − E₁, E₃ − E₁ e E₄ − E₁. Alguma é 1,80?"
    sucesso: "Isso mesmo: 1,80 não é nenhuma das diferenças (1,64; 1,94; 2,04) e é menor do que 2,18."
    resolucao: "As transições possíveis a partir de n = 1 exigem 1,64 (para n = 2), 1,94 (n = 3) ou 2,04 × 10⁻¹⁸ J (n = 4); remover o eletrão exige 2,18 × 10⁻¹⁸ J. 1,80 não é nenhum destes valores e é menor do que 2,18, por isso o fotão não é absorvido."

  - tipo: numero
    titulo: "Um fotão com energia a mais"
    enunciado: "Um fotão de 2,50 × 10⁻¹⁸ J incide num átomo de hidrogénio no estado fundamental e remove o eletrão. Com que energia cinética sai o eletrão? Apresenta o resultado em × 10⁻¹⁸ J."
    competencia: q10-eletroes-energia-remocao
    resposta: { valor: 0.32, tolerancia: 0.005, unidade: "× 10⁻¹⁸ J" }
    erros:
      - quando: { entre: [2.49, 2.51] }
        mensagem: "Essa é a energia do fotão. Parte dela é gasta a remover o eletrão; só o resto fica como energia cinética."
        conceito_errado: energia-cinetica-remocao
      - quando: { entre: [4.67, 4.69] }
        mensagem: "Somaste as energias. A energia de remoção é gasta: E(fotão) = E(remoção) + Ec."
        conceito_errado: energia-cinetica-remocao
      - quando: { entre: [2.17, 2.19] }
        mensagem: "Essa é a energia de remoção. O que se pede é o excesso que fica como energia cinética."
        conceito_errado: energia-cinetica-remocao
      - quando: { entre: [3.1, 3.3] }
        mensagem: "Atenção à unidade: a resposta é pedida em × 10⁻¹⁸ J. 3,2 × 10⁻¹⁹ J = 0,32 × 10⁻¹⁸ J."
        conceito_errado: conversao-unidades
    dicas:
      - "Para remover o eletrão do estado fundamental são precisos 2,18 × 10⁻¹⁸ J."
      - "E(fotão) = E(remoção) + Ec"
    sucesso: "Certo: Ec = 2,50 − 2,18 = 0,32 × 10⁻¹⁸ J."
    resolucao: "A energia do fotão é usada primeiro para remover o eletrão (2,18 × 10⁻¹⁸ J, a energia de remoção a partir de n = 1). O que sobra fica como energia cinética: Ec = 2,50 − 2,18 = 0,32 × 10⁻¹⁸ J."

  - tipo: fotao
    titulo: "A partir do nível 2"
    enunciado: "Agora o eletrão já está num estado excitado, no nível n = 2. Escolhe a energia **mínima** de um fotão que o remove do átomo."
    competencia: q10-eletroes-energia-remocao
    niveis:
      - { n: 1, energia: -2.18 }
      - { n: 2, energia: -0.545 }
      - { n: 3, energia: -0.242 }
      - { n: 4, energia: -0.136 }
    inicial: 2
    max: 1.2
    objetivo: { tipo: ionizar, minimo: true, tolerancia: 0.01 }
    erros:
      - quando: { entre: [2.17, 2.19] }
        mensagem: "2,18 é a energia de remoção a partir do estado fundamental. Aqui o eletrão já está no nível 2: precisa de menos energia."
        conceito_errado: remocao-estado-excitado
      - quando: { entre: [1.62, 1.65] }
        mensagem: "1,64 é a energia entre os níveis 1 e 2. O que interessa agora é a distância do nível 2 até E = 0."
        conceito_errado: remocao-estado-excitado
      - quando: { entre: [0.29, 0.31] }
        mensagem: "Essa energia só leva o eletrão ao nível 3: não o remove."
        conceito_errado: excitar-vs-ionizar
      - quando: { entre: [0.40, 0.42] }
        mensagem: "Essa energia só leva o eletrão ao nível 4: não o remove."
        conceito_errado: excitar-vs-ionizar
      - quando: { entre: [0.56, 1.6] }
        mensagem: "Esse fotão remove o eletrão, mas sobra energia cinética. Procura a energia **mínima**."
        conceito_errado: remocao-estado-excitado
    dicas:
      - "O eletrão fica livre quando chega a E = 0 (n = ∞)."
      - "E(mínima) = 0 − E₂"
    sucesso: "Certo! A partir do nível 2 bastam 0,545 × 10⁻¹⁸ J: quatro vezes menos do que a partir do estado fundamental."
    resolucao: "Para remover o eletrão, ele tem de chegar a E = 0. A partir do nível 2, a energia mínima é 0 − E₂ = 0 − (−0,545) = 0,545 × 10⁻¹⁸ J. É muito menos do que os 2,18 × 10⁻¹⁸ J necessários a partir do estado fundamental."

revelacao:
  titulo: "Três destinos para um fotão"
---

Quando um fotão incide num átomo, há três possibilidades:

- **A energia é exatamente a diferença entre dois níveis:** o fotão é absorvido e o eletrão passa para um nível superior (fica excitado).
- **A energia é menor do que a de remoção e não corresponde a nenhuma transição:** o fotão **não é absorvido**. A energia do eletrão é quantizada: não há meias-transições.
- **A energia é igual ou maior do que a de remoção:** o eletrão é removido (o átomo fica ionizado) e o excesso fica como energia cinética: **E(fotão) = E(remoção) + Ec**.

A energia de remoção depende do nível onde está o eletrão: 2,18 × 10⁻¹⁸ J a partir de n = 1, mas só 0,545 × 10⁻¹⁸ J a partir de n = 2.
