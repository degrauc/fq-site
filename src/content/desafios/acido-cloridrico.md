---
titulo: "Ácido clorídrico: do frasco à diluição"
resumo: "Quem dá e quem recebe o protão? Calcula o pH, dilui a solução e descobre quantos iões OH⁻ ainda lá estão."
ano: 11
dificuldade: 2
minutos: 7
autoria: ia
revisto: true

enunciado: "No laboratório há uma solução aquosa de ácido clorídrico de concentração 0,010 mol dm⁻³, a 25 °C. O HCl é um ácido forte: ioniza-se completamente em água."
dados:
  titulo: "Dados (25 °C)"
  valores:
    - "HCl(aq) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)"
    - "Kw = 1,0 × 10⁻¹⁴"

passos:
  - tipo: associar
    titulo: "Quem é quem?"
    enunciado: "Segundo Brönsted e Lowry, classifica cada espécie da reação de ionização do HCl."
    competencia: q11-ab-bronsted
    rotulo_escolha: "É"
    itens:
      - { id: hcl, rotulo: "HCl" }
      - { id: h2o, rotulo: "H₂O" }
      - { id: h3o, rotulo: "H₃O⁺" }
      - { id: cl, rotulo: "Cl⁻" }
    opcoes:
      - { id: acido, texto: "Ácido" }
      - { id: base, texto: "Base" }
      - { id: acido-conj, texto: "Ácido conjugado" }
      - { id: base-conj, texto: "Base conjugada" }
    resposta: { hcl: acido, h2o: base, h3o: acido-conj, cl: base-conj }
    erros:
      - quando: { itens: [hcl, h2o] }
        mensagem: "Um ácido cede um protão (H⁺) e uma base aceita-o. Aqui, o HCl cede o protão e a água recebe-o."
        conceito_errado: bronsted-doa-aceita-protao
      - quando: { itens: [h3o, cl] }
        mensagem: "O ácido conjugado vem da base que recebeu o protão (H₂O → H₃O⁺). A base conjugada vem do ácido que o perdeu (HCl → Cl⁻)."
        conceito_errado: pares-conjugados
    dicas:
      - "Segue o protão (H⁺): quem o perde e quem o ganha?"
    sucesso: "Muito bem! Os pares conjugados são HCl/Cl⁻ e H₃O⁺/H₂O."
    resolucao: "O HCl cede um protão (é o ácido) e a H₂O aceita-o (é a base). O H₃O⁺ é o ácido conjugado da água e o Cl⁻ é a base conjugada do HCl."

  - tipo: numero
    titulo: "O pH da solução"
    enunciado: "Qual é o pH da solução de HCl 0,010 mol dm⁻³?"
    competencia: q11-ab-ph-fortes
    resposta: { valor: 2.0, tolerancia: 0.05 }
    erros:
      - quando: { entre: [-2.05, -1.95] }
        mensagem: "Falta o sinal menos: pH = −log[H₃O⁺]."
        conceito_errado: definicao-ph
      - quando: { entre: [0.009, 0.011] }
        mensagem: "Essa é a concentração de H₃O⁺. O pH é −log dessa concentração."
        conceito_errado: definicao-ph
    dicas:
      - "Como o ácido é forte, [H₃O⁺] = 0,010 mol dm⁻³."
      - "pH = −log[H₃O⁺]"
    sucesso: "Certo: pH = −log(0,010) = 2,0."
    resolucao: "O HCl é um ácido forte, por isso [H₃O⁺] = 0,010 mol dm⁻³. pH = −log(0,010) = 2,0."

  - tipo: numero
    titulo: "Diluir 10 vezes"
    enunciado: "Mediram-se 10,0 cm³ desta solução e diluíram-se com água até 100,0 cm³. Qual é o pH da nova solução?"
    competencia: q11-ab-ph-fortes
    resposta: { valor: 3.0, tolerancia: 0.05 }
    erros:
      - quando: { entre: [1.95, 2.05] }
        mensagem: "Ao diluir, a concentração de H₃O⁺ diminui, por isso o pH muda."
        conceito_errado: diluicao-ph
      - quando: { entre: [0.95, 1.05] }
        mensagem: "Diluir torna a solução menos ácida: o pH aumenta, não diminui."
        conceito_errado: diluicao-ph
    dicas:
      - "O volume aumentou 10 vezes, por isso a concentração ficou 10 vezes menor."
    sucesso: "Certo: [H₃O⁺] = 0,0010 mol dm⁻³, pH = 3,0."
    resolucao: "O volume aumenta 10 vezes, por isso [H₃O⁺] = 0,010 ÷ 10 = 0,0010 mol dm⁻³ e pH = −log(0,0010) = 3,0."

  - tipo: escolha
    titulo: "E os iões OH⁻?"
    enunciado: "Na solução inicial (pH = 2,0), qual é a concentração de iões OH⁻?"
    competencia: q11-ab-autoionizacao
    opcoes:
      - { id: e12, texto: "1,0 × 10⁻¹² mol dm⁻³" }
      - { id: e2, texto: "1,0 × 10⁻² mol dm⁻³" }
      - { id: e7, texto: "1,0 × 10⁻⁷ mol dm⁻³" }
      - { id: zero, texto: "Zero: numa solução ácida não há OH⁻." }
    resposta: e12
    erros:
      - quando: { escolheu: e2 }
        mensagem: "Essa é a concentração de H₃O⁺. Usa Kw = [H₃O⁺] × [OH⁻]."
        conceito_errado: kw-relacao
      - quando: { escolheu: e7 }
        mensagem: "[OH⁻] = 1,0 × 10⁻⁷ mol dm⁻³ só numa solução neutra, a 25 °C."
        conceito_errado: kw-relacao
      - quando: { escolheu: zero }
        mensagem: "A autoionização da água acontece sempre: mesmo numa solução ácida há OH⁻, só que muito pouco."
        conceito_errado: kw-relacao
    dicas:
      - "[OH⁻] = Kw ÷ [H₃O⁺]"
    sucesso: "Certo: 1,0 × 10⁻¹⁴ ÷ 1,0 × 10⁻² = 1,0 × 10⁻¹² mol dm⁻³."
    resolucao: "[OH⁻] = Kw ÷ [H₃O⁺] = 1,0 × 10⁻¹⁴ ÷ 1,0 × 10⁻² = 1,0 × 10⁻¹² mol dm⁻³."

revelacao:
  titulo: "Na escala de pH"
  visual:
    tipo: escala-ph
    descricao: "Escala de pH: a solução inicial tem pH 2, a diluída pH 3 e a água pura pH 7"
    legenda: "Diluir 10 vezes um ácido forte aumenta o pH em uma unidade: a solução fica menos ácida, mas continua ácida."
    marcas:
      - { ph: 2, rotulo: "HCl 0,010 mol dm⁻³" }
      - { ph: 3, rotulo: "depois de diluir 10×" }
      - { ph: 7, rotulo: "água pura" }
---

Na reação HCl + H₂O → H₃O⁺ + Cl⁻, o **HCl cede um protão** (ácido) e a **água recebe-o** (base). Os pares conjugados são **HCl/Cl⁻** e **H₃O⁺/H₂O**.

- Como o HCl é um ácido forte, [H₃O⁺] = 0,010 mol dm⁻³ e **pH = −log(0,010) = 2,0**.
- Diluindo 10 vezes, [H₃O⁺] = 0,0010 mol dm⁻³ e **pH = 3,0**: a solução fica menos ácida.
- Mesmo numa solução ácida há iões OH⁻, por causa da autoionização da água: [OH⁻] = Kw ÷ [H₃O⁺] = **1,0 × 10⁻¹² mol dm⁻³**.
