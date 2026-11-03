---
titulo: "O gelo no sumo de laranja"
resumo: "Um cubo de gelo num copo de sumo. Derrete todo? E a que temperatura fica o sumo?"
ano: 10
dificuldade: 2
minutos: 8
autoria: ia
revisto: true

enunciado: "Deitaste 250 g de sumo de laranja a 25 °C num copo e juntaste um cubo de gelo de 50 g a 0 °C. Considera que o sumo se comporta como água e que não há trocas de energia com o exterior."
dados:
  titulo: "Dados"
  valores:
    - "c(água) = 4,18 × 10³ J kg⁻¹ °C⁻¹"
    - "ΔH(fusão do gelo) = 3,34 × 10⁵ J kg⁻¹"

passos:
  - tipo: numero
    titulo: "Fundir o gelo"
    enunciado: "Que energia é necessária para fundir todo o cubo de gelo? Apresenta o resultado em kJ."
    competencia: f10-term-mudancas-fase
    visual:
      tipo: grafico
      descricao: "Curva de aquecimento do gelo: a temperatura fica em 0 °C enquanto o gelo funde e só depois sobe"
      legenda: "Enquanto o gelo funde, recebe energia mas a temperatura **não sobe**: toda a energia vai para a mudança de fase."
      eixo_x: { rotulo: "Energia recebida pelo gelo", min: 0, max: 24 }
      eixo_y: { rotulo: "Temperatura / °C", min: -6, max: 30, marcas: [0, 25] }
      series:
        - nome: "Gelo / água"
          cor: fisica
          pontos: [[0, 0], [16.7, 0], [21.9, 25]]
      zonas:
        - { de: 0, ate: 16.7, texto: "o gelo funde (sempre a 0 °C)" }
      anotacoes:
        - { x: 16.7, y: 0, texto: "todo fundido" }
    resposta: { valor: 16.7, tolerancia: 0.2, unidade: "kJ" }
    erros:
      - quando: { entre: [16500, 16900] }
        mensagem: "Verifica as unidades: a massa tem de estar em kg (50 g = 0,050 kg) e o resultado em kJ (1 kJ = 1000 J)."
        conceito_errado: conversao-unidades
      - quando: { entre: [16.5e6, 16.9e6] }
        mensagem: "Atenção às unidades: a massa tem de estar em kg (50 g = 0,050 kg)."
        conceito_errado: conversao-unidades
    dicas:
      - "A energia para fundir uma massa *m* de gelo é E = *m* × ΔH(fusão)."
      - "50 g = 0,050 kg. No fim, converte J para kJ (divide por 1000)."
    sucesso: "Certo: 0,050 kg × 3,34 × 10⁵ J kg⁻¹ = 1,67 × 10⁴ J."
    resolucao: "E = m × ΔH(fusão) = 0,050 kg × 3,34 × 10⁵ J kg⁻¹ = 1,67 × 10⁴ J = 16,7 kJ."

  - tipo: numero
    titulo: "O sumo arrefece"
    enunciado: "Que energia cede o sumo se arrefecer de 25 °C até 0 °C? Apresenta o resultado em kJ."
    competencia: f10-term-capacidade-termica
    resposta: { valor: 26.1, tolerancia: 0.2, unidade: "kJ" }
    erros:
      - quando: { entre: [31.2, 31.5] }
        mensagem: "Só o sumo arrefece de 25 °C até 0 °C. A massa a usar é a do sumo (250 g), sem o gelo."
        conceito_errado: massa-errada-balanco
      - quando: { entre: [26000, 26300] }
        mensagem: "Verifica as unidades: a massa tem de estar em kg (250 g = 0,250 kg) e o resultado em kJ (1 kJ = 1000 J)."
        conceito_errado: conversao-unidades
      - quando: { entre: [26.1e6, 26.2e6] }
        mensagem: "Atenção às unidades: a massa tem de estar em kg (250 g = 0,250 kg)."
        conceito_errado: conversao-unidades
    dicas:
      - "E = *m* × *c* × ΔT"
      - "0,250 kg × 4,18 × 10³ J kg⁻¹ °C⁻¹ × 25 °C"
    sucesso: "Certo: 0,250 × 4,18 × 10³ × 25 ≈ 2,61 × 10⁴ J."
    resolucao: "E = m × c × ΔT = 0,250 kg × 4,18 × 10³ J kg⁻¹ °C⁻¹ × 25 °C ≈ 2,61 × 10⁴ J = 26,1 kJ."

  - tipo: escolha
    titulo: "Derrete todo?"
    enunciado: "Com estes dois valores, o que podes concluir?"
    competencia: f10-term-primeira-lei
    opcoes:
      - { id: sim, texto: "O gelo derrete todo: o sumo pode ceder mais energia (26,1 kJ) do que a necessária para o fundir (16,7 kJ)." }
      - { id: nao, texto: "Fica gelo no copo: o sumo não tem energia suficiente para o fundir." }
      - { id: depende, texto: "Não é possível saber sem conhecer a temperatura final." }
    resposta: sim
    erros:
      - quando: { escolheu: nao }
        mensagem: "Compara os dois valores: a energia que o sumo pode ceder até chegar a 0 °C e a energia para fundir todo o gelo."
        conceito_errado: comparar-energias-balanco
      - quando: { escolheu: depende }
        mensagem: "Não precisas da temperatura final. Basta comparar a energia que o sumo pode ceder até 0 °C com a energia para fundir o gelo."
        conceito_errado: comparar-energias-balanco
    sucesso: "Isso mesmo. E ainda sobra energia, por isso a temperatura final fica acima de 0 °C."
    resolucao: "Até chegar a 0 °C, o sumo pode ceder 26,1 kJ, e só são precisos 16,7 kJ para fundir todo o gelo. Por isso o gelo derrete todo e ainda sobra energia."

  - tipo: numero
    titulo: "A temperatura final"
    enunciado: "Qual é a temperatura final do sumo, depois de todo o gelo derreter?"
    competencia: f10-term-primeira-lei
    resposta: { valor: 7.5, tolerancia: 0.2, unidade: "°C" }
    erros:
      - quando: { entre: [8.8, 9.2] }
        mensagem: "Quase! Esqueceste-te de que a água que resulta do gelo derretido também aquece, de 0 °C até à temperatura final."
        conceito_errado: agua-fusao-aquece
      - quando: { entre: [20.6, 21.0] }
        mensagem: "Falta contar a energia necessária para fundir o gelo."
        conceito_errado: esquece-mudanca-fase
    dicas:
      - "Energia cedida pelo sumo = energia para fundir o gelo + energia para aquecer a água de fusão de 0 °C até *T*."
      - "0,250 × 4180 × (25 − *T*) = 0,050 × 3,34 × 10⁵ + 0,050 × 4180 × *T*"
    sucesso: "Certo! Cerca de 7,5 °C."
    resolucao: "Energia cedida pelo sumo = energia para fundir o gelo + energia para aquecer a água de fusão: 0,250 × 4180 × (25 − T) = 0,050 × 3,34 × 10⁵ + 0,050 × 4180 × T. Fica 26 125 − 1045 T = 16 700 + 209 T, logo T = 9425 ÷ 1254 ≈ 7,5 °C."

revelacao:
  titulo: "O balanço energético"
  visual:
    tipo: barras-energia
    descricao: "O sumo cede 18,3 kJ; o gelo recebe 16,7 kJ para fundir e 1,6 kJ para a água de fusão aquecer"
    legenda: "A energia que o sumo cede (barra de cima) é igual à soma das duas que o gelo recebe."
    unidade: "kJ"
    barras:
      - { rotulo: "O sumo cede (de 25 °C até 7,5 °C)", valor: 18.3, cor: fisica }
      - { rotulo: "Para fundir o gelo", valor: 16.7, cor: quimica }
      - { rotulo: "Para aquecer a água de fusão (de 0 °C até 7,5 °C)", valor: 1.6, cor: estrela }
---

O sumo cede energia ao arrefecer, e essa energia vai para duas coisas:

- **fundir o gelo**: 0,050 kg × 3,34 × 10⁵ J kg⁻¹ = 1,67 × 10⁴ J;
- **aquecer a água que resulta do gelo** de 0 °C até à temperatura final *T*.

Como não há trocas com o exterior, a energia cedida pelo sumo é igual à energia recebida pelo gelo:

0,250 × 4180 × (25 − *T*) = 1,67 × 10⁴ + 0,050 × 4180 × *T*

26 125 − 1045 *T* = 16 700 + 209 *T*, logo *T* = 9425 / 1254 ≈ **7,5 °C**.

O erro mais comum é esquecer que a água do gelo derretido também tem de aquecer. Sem esse termo, obtém-se cerca de 9,0 °C.
