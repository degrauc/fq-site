---
titulo: "Simples, dupla ou tripla"
resumo: "Estruturas de Lewis do etano, eteno, etino, dióxido de carbono e amoníaco. Energia e comprimento das ligações azoto–azoto."
ano: 10
dificuldade: 2
minutos: 10
autoria: ia
revisto: false
notas_internas: "Valores médios: N–N 145 pm e 160 kJ/mol; N=N 125 pm e 418 kJ/mol; N≡N 110 pm e 945 kJ/mol. Os exemplos são diferentes dos da página de teoria (F₂, O₂, N₂; C–C, C=C, C≡C). Linguagem no registo dos exames nacionais."

enunciado: "No modelo de Lewis, cada átomo partilha eletrões de valência até ficar com oito eletrões à sua volta (regra do octeto). O átomo de hidrogénio fica com dois."

passos:
  - tipo: associar
    titulo: "Três hidrocarbonetos"
    enunciado: "O etano (C₂H₆), o eteno (C₂H₄) e o etino (C₂H₂) têm dois átomos de carbono ligados entre si. Cada átomo de carbono tem 4 eletrões de valência e cada átomo de hidrogénio estabelece uma única ligação. Classifique a ligação carbono–carbono em cada molécula."
    competencia: q10-ligacao-lewis
    rotulo_escolha: "Ligação carbono–carbono"
    itens:
      - { id: etano, rotulo: "Etano, C₂H₆" }
      - { id: eteno, rotulo: "Eteno, C₂H₄" }
      - { id: etino, rotulo: "Etino, C₂H₂" }
    opcoes:
      - { id: simples, texto: "Simples" }
      - { id: dupla, texto: "Dupla" }
      - { id: tripla, texto: "Tripla" }
    resposta: { etano: simples, eteno: dupla, etino: tripla }
    erros:
      - quando: { item: etino, escolheu: [simples, dupla] }
        mensagem: "No etino, cada átomo de carbono está ligado a um só átomo de hidrogénio. Para completar o octeto, partilha **três** pares de eletrões com o outro carbono."
        conceito_errado: contar-pares-lewis
      - quando: { item: etano, escolheu: [dupla, tripla] }
        mensagem: "No etano, cada átomo de carbono está ligado a três átomos de hidrogénio. Só lhe falta partilhar **um** par de eletrões com o outro carbono."
        conceito_errado: contar-pares-lewis
      - quando: { item: eteno, escolheu: [simples, tripla] }
        mensagem: "No eteno, cada átomo de carbono está ligado a dois átomos de hidrogénio. Para completar o octeto, partilha **dois** pares de eletrões com o outro carbono."
        conceito_errado: contar-pares-lewis
    dicas:
      - "Conte quantos átomos de hidrogénio estão ligados a cada átomo de carbono."
      - "Cada carbono partilha 4 pares de eletrões no total. Os que não partilha com hidrogénios, partilha com o outro carbono."
    sucesso: "Correto. Etano: C–C; eteno: C=C; etino: C≡C."
    resolucao: "Cada átomo de carbono partilha os seus 4 eletrões de valência, ou seja, estabelece 4 ligações (4 pares partilhados). No etano, cada C liga-se a 3 H e partilha 1 par com o outro C (ligação simples). No eteno, liga-se a 2 H e partilha 2 pares (ligação dupla). No etino, liga-se a 1 H e partilha 3 pares (ligação tripla)."

  - tipo: numero
    titulo: "Pares não ligantes no CO₂"
    enunciado: "Na molécula de dióxido de carbono, CO₂, o átomo de carbono estabelece uma ligação dupla com cada um dos dois átomos de oxigénio. Indique o número total de pares de eletrões não ligantes na estrutura de Lewis desta molécula."
    competencia: q10-ligacao-lewis
    dados:
      titulo: "Eletrões de valência"
      valores:
        - "C: 4"
        - "O: 6"
    resposta: { valor: 4, tolerancia: 0 }
    erros:
      - quando: { entre: [2, 2] }
        mensagem: "Cada átomo de oxigénio tem 2 pares não ligantes, e há **dois** átomos de oxigénio."
        conceito_errado: contar-pares-lewis
      - quando: { entre: [0, 0] }
        mensagem: "O átomo de carbono não tem pares não ligantes, mas os átomos de oxigénio têm. Cada O partilha 2 pares e fica com 2 pares só seus."
        conceito_errado: contar-pares-lewis
      - quando: { entre: [8, 8] }
        mensagem: "8 é o número de **eletrões** não ligantes. A pergunta pede o número de **pares**."
        conceito_errado: contar-pares-lewis
    dicas:
      - "Cada oxigénio tem 6 eletrões de valência e partilha 2 deles na ligação dupla. Quantos eletrões ficam só seus?"
    sucesso: "Correto: 2 pares não ligantes em cada átomo de oxigénio, 4 no total."
    resolucao: "Cada átomo de oxigénio tem 6 eletrões de valência. Na ligação dupla com o carbono partilha 2 deles, e ficam 4 eletrões não partilhados, ou seja, 2 pares não ligantes. O carbono partilha os seus 4 eletrões nas duas ligações duplas e não tem pares não ligantes. No total: 2 × 2 = 4 pares não ligantes."

  - tipo: numero
    titulo: "Eletrões de valência no NH₃"
    enunciado: "Indique o número total de eletrões de valência representados na estrutura de Lewis da molécula de amoníaco, NH₃."
    competencia: q10-ligacao-lewis
    dados:
      titulo: "Números atómicos"
      valores:
        - "Z(N) = 7"
        - "Z(H) = 1"
    resposta: { valor: 8, tolerancia: 0 }
    erros:
      - quando: { entre: [10, 10] }
        mensagem: "O azoto tem 7 eletrões, mas só 5 são de valência (1s² 2s² 2p³: os do nível 2). Os eletrões do cerne não se representam na estrutura de Lewis."
        conceito_errado: eletroes-valencia-vs-totais
      - quando: { entre: [6, 6] }
        mensagem: "Contou os eletrões das três ligações N–H, mas falta o par não ligante do azoto."
        conceito_errado: contar-pares-lewis
      - quando: { entre: [4, 4] }
        mensagem: "Há 4 **pares** de eletrões (3 ligantes e 1 não ligante). A pergunta pede o número de **eletrões**."
        conceito_errado: contar-pares-lewis
    dicas:
      - "Escreva a configuração eletrónica do azoto. Quais são os eletrões de valência?"
    sucesso: "Correto: 5 eletrões de valência do azoto + 3 dos hidrogénios = 8 (3 pares ligantes e 1 par não ligante)."
    resolucao: "O azoto (1s² 2s² 2p³) tem 5 eletrões de valência e cada hidrogénio tem 1. No total: 5 + 3 × 1 = 8 eletrões de valência, ou seja, 4 pares: 3 pares ligantes (ligações N–H) e 1 par não ligante no azoto."

  - tipo: associar
    titulo: "Ligações azoto–azoto"
    enunciado: "Os comprimentos médios das ligações azoto–azoto simples, dupla e tripla são, por ordem aleatória, 110 pm, 125 pm e 145 pm. Associe cada ligação ao respetivo comprimento."
    competencia: q10-ligacao-parametros
    rotulo_escolha: "Comprimento de ligação"
    itens:
      - { id: simples, rotulo: "N–N (na hidrazina, N₂H₄)" }
      - { id: dupla, rotulo: "N=N (na diazena, N₂H₂)" }
      - { id: tripla, rotulo: "N≡N (no azoto, N₂)" }
    opcoes:
      - { id: p110, texto: "110 pm" }
      - { id: p125, texto: "125 pm" }
      - { id: p145, texto: "145 pm" }
    resposta: { simples: p145, dupla: p125, tripla: p110 }
    erros:
      - quando: { item: tripla, escolheu: p145 }
        mensagem: "Quantos mais pares de eletrões são partilhados entre os mesmos dois átomos, **mais curta** é a ligação."
        conceito_errado: comprimento-energia-ligacao
      - quando: { item: simples, escolheu: p110 }
        mensagem: "A ligação simples é a que tem menos pares partilhados: é a **mais comprida**."
        conceito_errado: comprimento-energia-ligacao
    dicas:
      - "Mais pares partilhados → maior atração dos núcleos pelos eletrões partilhados → núcleos mais próximos."
    sucesso: "Correto. N–N 145 pm, N=N 125 pm, N≡N 110 pm."
    resolucao: "Entre os mesmos átomos, o comprimento de ligação diminui com o número de pares de eletrões partilhados. A ligação simples N–N é a mais comprida (145 pm), a dupla N=N tem comprimento intermédio (125 pm) e a tripla N≡N é a mais curta (110 pm)."

  - tipo: escolha
    titulo: "Porque é a tripla mais forte?"
    enunciado: "A energia da ligação N≡N (945 kJ mol⁻¹) é muito superior à da ligação N–N (160 kJ mol⁻¹). Selecione a opção que explica esta diferença."
    competencia: q10-ligacao-parametros
    opcoes:
      - { id: pares, texto: "Na ligação tripla, os dois átomos partilham três pares de eletrões. A atração dos núcleos pelos eletrões partilhados é maior, pelo que a ligação é mais forte e mais curta." }
      - { id: comprida, texto: "A ligação tripla é mais comprida, e as ligações mais compridas são mais fortes." }
      - { id: total, texto: "Na molécula de N₂, os átomos de azoto têm mais eletrões no total do que na hidrazina." }
      - { id: nao-ligantes, texto: "Na molécula de N₂, cada átomo de azoto tem mais pares não ligantes do que na hidrazina." }
    resposta: pares
    erros:
      - quando: { escolheu: comprida }
        mensagem: "A ligação tripla é a **mais curta**. Entre os mesmos átomos, ligações mais curtas são mais fortes."
        conceito_errado: comprimento-energia-ligacao
      - quando: { escolheu: total }
        mensagem: "Os átomos de azoto têm sempre 7 eletrões. O que muda é o número de pares de eletrões **partilhados** entre os dois átomos."
        conceito_errado: comprimento-energia-ligacao
      - quando: { escolheu: nao-ligantes }
        mensagem: "Na molécula de N₂, cada azoto tem apenas um par não ligante. A força da ligação depende dos pares **ligantes** (partilhados)."
        conceito_errado: contar-pares-lewis
    dicas:
      - "O que muda entre uma ligação simples e uma tripla entre os mesmos dois átomos?"
    sucesso: "Correto. Mais pares partilhados: ligação mais forte e mais curta."
    resolucao: "Na ligação tripla há três pares de eletrões partilhados entre os dois átomos de azoto, contra um só na ligação simples. A maior densidade eletrónica entre os núcleos aumenta a atração, pelo que a ligação tripla é mais forte (maior energia de ligação) e mais curta (menor comprimento de ligação)."

revelacao:
  titulo: "Síntese"
---

- Na **estrutura de Lewis** representam-se apenas os **eletrões de valência**. Cada átomo fica com oito eletrões à sua volta (o hidrogénio com dois): os que partilha (pares ligantes) e os que ficam só seus (pares não ligantes).
- Um par partilhado forma uma **ligação simples**; dois pares, uma **dupla**; três pares, uma **tripla**.
- **Entre os mesmos dois átomos**, quanto maior o número de pares partilhados, **maior a energia de ligação** e **menor o comprimento de ligação**: N–N (160 kJ mol⁻¹, 145 pm), N=N (418 kJ mol⁻¹, 125 pm), N≡N (945 kJ mol⁻¹, 110 pm).
