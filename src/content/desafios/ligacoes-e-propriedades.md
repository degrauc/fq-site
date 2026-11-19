---
titulo: "Ligações e propriedades"
resumo: "Tipos de ligação, formação de um composto iónico, geometria e polaridade de moléculas e ligações de hidrogénio."
ano: 10
dificuldade: 3
minutos: 12
autoria: ia
revisto: false
notas_internas: "Nível exame. Exemplos diferentes dos da página de teoria. Pontos de ebulição: NH₃ −33 °C, PH₃ −88 °C. Linguagem no registo dos exames nacionais."

enunciado: "As propriedades de uma substância dependem do tipo de ligação entre as suas unidades estruturais. Nas substâncias moleculares, dependem também da forma das moléculas e das forças que se estabelecem entre elas."

passos:
  - tipo: associar
    titulo: "Tipo de ligação"
    enunciado: "Classifique a ligação química predominante em cada uma das substâncias."
    competencia: q10-ligacao-tipos
    rotulo_escolha: "Ligação"
    itens:
      - { id: caf2, rotulo: "Fluoreto de cálcio, CaF₂" }
      - { id: al, rotulo: "Alumínio, Al" }
      - { id: so2, rotulo: "Dióxido de enxofre, SO₂" }
      - { id: hcl, rotulo: "Cloreto de hidrogénio, HCl" }
    opcoes:
      - { id: covalente, texto: "Covalente" }
      - { id: ionica, texto: "Iónica" }
      - { id: metalica, texto: "Metálica" }
    resposta: { caf2: ionica, al: metalica, so2: covalente, hcl: covalente }
    erros:
      - quando: { item: hcl, escolheu: ionica }
        mensagem: "Em solução aquosa, o HCl origina iões, mas o hidrogénio e o cloro são ambos não metais: na molécula de HCl a ligação é **covalente**."
        conceito_errado: tipo-ligacao-elementos
      - quando: { item: caf2, escolheu: [covalente, metalica] }
        mensagem: "O cálcio é um metal e o flúor um não metal: há transferência de eletrões e forma-se um composto **iónico**."
        conceito_errado: tipo-ligacao-elementos
      - quando: { item: al }
        mensagem: "O alumínio é um metal: a ligação entre os seus átomos é **metálica**."
        conceito_errado: tipo-ligacao-elementos
      - quando: { item: so2 }
        mensagem: "O enxofre e o oxigénio são não metais: partilham pares de eletrões (ligação **covalente**)."
        conceito_errado: tipo-ligacao-elementos
    dicas:
      - "Identifique, em cada substância, se os elementos são metais ou não metais."
    sucesso: "Correto. Metal + não metal: iónica; só metais: metálica; só não metais: covalente."
    resolucao: "O CaF₂ é formado por um metal (Ca) e um não metal (F): ligação iónica. O Al é um metal: ligação metálica. O SO₂ e o HCl são formados apenas por não metais: ligação covalente."

  - tipo: escolha
    titulo: "Formação do fluoreto de cálcio"
    enunciado: "O cálcio pertence ao grupo 2 e o flúor ao grupo 17 da Tabela Periódica. Selecione a opção que descreve corretamente a formação do fluoreto de cálcio, CaF₂."
    competencia: q10-ligacao-tipos
    opcoes:
      - { id: certo, texto: "Cada átomo de cálcio cede dois eletrões, originando o ião Ca²⁺, e cada átomo de flúor recebe um eletrão, originando o ião F⁻. Os iões de carga oposta atraem-se." }
      - { id: partilha, texto: "Cada átomo de cálcio partilha um par de eletrões com cada átomo de flúor." }
      - { id: invertido, texto: "Cada átomo de flúor cede um eletrão ao cálcio, originando os iões F⁺ e Ca²⁻." }
      - { id: deslocalizados, texto: "Os eletrões de valência do cálcio e do flúor ficam deslocalizados por todo o sólido." }
    resposta: certo
    erros:
      - quando: { escolheu: partilha }
        mensagem: "A partilha de pares de eletrões caracteriza a ligação covalente, entre não metais. Entre um metal e um não metal há **transferência** de eletrões."
        conceito_errado: transferencia-eletroes-ionica
      - quando: { escolheu: invertido }
        mensagem: "O metal (cálcio, grupo 2) é que cede eletrões e forma um catião. O flúor (grupo 17) recebe um eletrão e forma um anião."
        conceito_errado: transferencia-eletroes-ionica
      - quando: { escolheu: deslocalizados }
        mensagem: "Eletrões deslocalizados por todo o sólido caracterizam a ligação metálica, entre átomos de metais."
        conceito_errado: transferencia-eletroes-ionica
    dicas:
      - "Quantos eletrões de valência tem um átomo do grupo 2? E quantos faltam a um átomo do grupo 17 para completar o octeto?"
    sucesso: "Correto. Por cada ião Ca²⁺ há dois iões F⁻, o que explica a fórmula CaF₂."
    resolucao: "O cálcio (grupo 2) tem 2 eletrões de valência e cede-os, originando o ião Ca²⁺. O flúor (grupo 17) tem 7 eletrões de valência e recebe 1, originando o ião F⁻. Os iões de carga oposta atraem-se (ligação iónica). Para a carga total ser nula, há dois iões F⁻ por cada ião Ca²⁺: CaF₂."

  - tipo: associar
    titulo: "Geometria molecular"
    enunciado: "Indique a geometria de cada uma das moléculas."
    competencia: q10-ligacao-geometria-polaridade
    dados:
      titulo: "Eletrões de valência"
      valores:
        - "H: 1"
        - "C: 4"
        - "N e P: 5"
        - "S: 6"
        - "Cl: 7"
    rotulo_escolha: "Geometria"
    itens:
      - { id: hcn, rotulo: "HCN (átomo central: C)" }
      - { id: h2s, rotulo: "H₂S (átomo central: S)" }
      - { id: ph3, rotulo: "PH₃ (átomo central: P)" }
      - { id: ccl4, rotulo: "CCl₄ (átomo central: C)" }
    opcoes:
      - { id: linear, texto: "Linear" }
      - { id: angular, texto: "Angular" }
      - { id: piramidal, texto: "Piramidal trigonal" }
      - { id: tetraedrica, texto: "Tetraédrica" }
    resposta: { hcn: linear, h2s: angular, ph3: piramidal, ccl4: tetraedrica }
    erros:
      - quando: { item: h2s, escolheu: linear }
        mensagem: "O enxofre tem dois pares não ligantes, que repelem os pares ligantes: a molécula de H₂S é angular, como a de H₂O."
        conceito_errado: pares-nao-ligantes-geometria
      - quando: { item: h2s, escolheu: tetraedrica }
        mensagem: "Os quatro pares de eletrões do S dispõem-se num tetraedro, mas a geometria descreve só a posição dos **átomos**. Com três átomos, a molécula é angular."
        conceito_errado: geometria-pares-vs-atomos
      - quando: { item: ph3, escolheu: tetraedrica }
        mensagem: "O fósforo tem três pares ligantes e um par não ligante. A geometria descreve só a posição dos átomos: a molécula é piramidal trigonal, como o NH₃."
        conceito_errado: geometria-pares-vs-atomos
      - quando: { item: hcn, escolheu: angular }
        mensagem: "No HCN, o carbono liga-se ao H (ligação simples) e ao N (ligação tripla) e não tem pares não ligantes: os dois grupos de eletrões afastam-se a 180°."
        conceito_errado: pares-nao-ligantes-geometria
    dicas:
      - "Para cada átomo central, conte os átomos ligados e os pares não ligantes."
      - "Os pares não ligantes contam para a repulsão, mas não para o nome da geometria."
    sucesso: "Correto. HCN linear, H₂S angular, PH₃ piramidal trigonal, CCl₄ tetraédrica."
    resolucao: "No HCN, o C está ligado a 2 átomos (H–C≡N) e não tem pares não ligantes: linear. No H₂S, o S está ligado a 2 átomos e tem 2 pares não ligantes: angular. No PH₃, o P está ligado a 3 átomos e tem 1 par não ligante: piramidal trigonal. No CCl₄, o C está ligado a 4 átomos e não tem pares não ligantes: tetraédrica."

  - tipo: escolha
    titulo: "Polaridade do CCl₄"
    enunciado: "As ligações C–Cl são polares. Selecione a opção correta relativa à molécula de tetraclorometano, CCl₄."
    competencia: q10-ligacao-geometria-polaridade
    opcoes:
      - { id: apolar-simetrica, texto: "É apolar, porque é tetraédrica e simétrica: os efeitos das quatro ligações polares anulam-se." }
      - { id: polar-ligacoes, texto: "É polar, porque as ligações C–Cl são polares." }
      - { id: apolar-ligacoes, texto: "É apolar, porque as ligações C–Cl são apolares." }
      - { id: polar-pares, texto: "É polar, porque o átomo de carbono tem pares de eletrões não ligantes." }
    resposta: apolar-simetrica
    erros:
      - quando: { escolheu: polar-ligacoes }
        mensagem: "Uma molécula com ligações polares pode ser apolar, se a sua geometria for simétrica."
        conceito_errado: polaridade-ligacao-vs-molecula
      - quando: { escolheu: apolar-ligacoes }
        mensagem: "O enunciado indica que as ligações C–Cl são polares. A molécula é apolar por outro motivo: a sua simetria."
        conceito_errado: polaridade-ligacao-vs-molecula
      - quando: { escolheu: polar-pares }
        mensagem: "No CCl₄, o carbono partilha os seus 4 eletrões de valência nas quatro ligações e não tem pares não ligantes."
        conceito_errado: pares-nao-ligantes-geometria
    dicas:
      - "Compare com o CH₄: a mesma geometria, com quatro ligações iguais à volta do carbono."
    sucesso: "Correto. Tal como o CO₂ e o CH₄, o CCl₄ é apolar por ser simétrico."
    resolucao: "As quatro ligações C–Cl são polares, mas estão dispostas simetricamente num tetraedro à volta do carbono, que não tem pares não ligantes. Os efeitos das quatro ligações anulam-se, e a molécula é apolar."

  - tipo: escolha
    titulo: "Amoníaco e fosfina"
    enunciado: "O amoníaco, NH₃ (M = 17,0 g mol⁻¹), tem ponto de ebulição −33 °C. A fosfina, PH₃ (M = 34,0 g mol⁻¹), tem ponto de ebulição −88 °C. Selecione a opção que explica a diferença."
    competencia: q10-ligacao-intermoleculares
    opcoes:
      - { id: ligacoes-h, texto: "Entre moléculas de NH₃ estabelecem-se ligações de hidrogénio, porque o hidrogénio está ligado a um átomo de azoto. Entre moléculas de PH₃, não." }
      - { id: quebra, texto: "Na ebulição do NH₃ quebram-se ligações N–H, que são mais fortes do que as ligações P–H." }
      - { id: massa, texto: "Quanto menor for a massa molar, mais intensas são as forças intermoleculares." }
      - { id: polaridade, texto: "A molécula de NH₃ é polar e a de PH₃ é apolar, por ter geometria diferente." }
    resposta: ligacoes-h
    erros:
      - quando: { escolheu: quebra }
        mensagem: "Na ebulição, as moléculas separam-se umas das outras: as ligações covalentes dentro de cada molécula **não se quebram**."
        conceito_errado: ebulicao-quebra-ligacoes
      - quando: { escolheu: massa }
        mensagem: "Para forças do mesmo tipo, uma massa molar maior costuma dar forças intermoleculares mais intensas. O NH₃ é a exceção por outra razão: as ligações de hidrogénio."
        conceito_errado: massa-molar-ebulicao
      - quando: { escolheu: polaridade }
        mensagem: "As duas moléculas são piramidais trigonais e ambas são polares. A diferença está no tipo de força intermolecular."
        conceito_errado: polaridade-ligacao-vs-molecula
    dicas:
      - "Que condição é necessária para haver ligações de hidrogénio entre moléculas?"
    sucesso: "Correto. As ligações de hidrogénio entre moléculas de NH₃ são mais intensas do que as forças entre moléculas de PH₃, apesar de a fosfina ter maior massa molar."
    resolucao: "Há ligações de hidrogénio quando um átomo de H está ligado a N, O ou F. No NH₃ isso acontece; no PH₃, o H está ligado a P e não há ligações de hidrogénio, apenas forças de Van der Waals. As ligações de hidrogénio são mais intensas, pelo que é necessária mais energia para separar as moléculas de NH₃: o seu ponto de ebulição é mais alto, apesar da menor massa molar."

revelacao:
  titulo: "Síntese"
---

- **Tipo de ligação:** metal + não metal → **iónica** (transferência de eletrões, iões de carga oposta); só metais → **metálica** (eletrões deslocalizados); só não metais → **covalente** (partilha de pares de eletrões).
- **Geometria:** os pares de eletrões à volta do átomo central afastam-se o mais possível. O nome da geometria descreve só a posição dos **átomos**: com pares não ligantes, a molécula pode ser angular (H₂S) ou piramidal trigonal (PH₃).
- **Polaridade:** uma molécula com ligações polares é **apolar** se for simétrica (CCl₄, CO₂).
- **Ligações de hidrogénio:** formam-se quando o H está ligado a N, O ou F. São mais intensas do que as forças de Van der Waals e explicam pontos de ebulição anormalmente altos, como o do NH₃ ou o da H₂O.
