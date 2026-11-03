---
titulo: "O elevador e a balança"
resumo: "Sobe num elevador em cima de uma balança. O que marca ao arrancar, a meio da viagem e a travar?"
ano: 11
dificuldade: 2
minutos: 7
autoria: ia
revisto: true

enunciado: "A Marta (60 kg) está de pé em cima de uma balança graduada em newtons, dentro de um elevador. A balança mede a intensidade da força que a Marta exerce sobre ela, que é igual à da força normal que a balança exerce sobre a Marta."
dados:
  titulo: "Dados"
  valores:
    - "m = 60 kg"
    - "g = 10 m s⁻²"

passos:
  - tipo: numero
    titulo: "O elevador arranca para cima"
    enunciado: "O elevador começa a subir com uma aceleração de módulo 2,0 m s⁻². Quanto marca a balança?"
    competencia: f11-int-leis-newton
    visual:
      tipo: diagrama-forcas
      legenda: "A seta de N está curta e tracejada porque ainda não sabes a sua intensidade. A aceleração **a** aponta para cima: N tem de ser maior ou menor do que P?"
      aceleracao: cima
      forcas:
        - { nome: "P", sentido: baixo, valor: 600 }
        - { nome: "N", sentido: cima }
    resposta: { valor: 720, tolerancia: 1, unidade: "N" }
    erros:
      - quando: { entre: [599, 601] }
        mensagem: "Isso é o peso da Marta. Mas o elevador está a acelerar para cima, por isso a resultante das forças não é nula: aponta para cima."
        conceito_errado: peso-vs-normal
      - quando: { entre: [479, 481] }
        mensagem: "Atenção ao sentido: a aceleração aponta para cima, por isso a resultante (N − P) também aponta para cima e é positiva."
        conceito_errado: sentido-aceleracao-forca
      - quando: { entre: [119, 121] }
        mensagem: "120 N é a resultante das forças (m × a). A força normal tem de equilibrar o peso *e* ainda fornecer essa resultante."
        conceito_errado: resultante-vs-forca
    dicas:
      - "Sobre a Marta atuam duas forças: o peso (para baixo) e a força normal (para cima)."
      - "Pela 2.ª lei de Newton: N − P = m × a."
    sucesso: "Certo: N = m (g + a) = 60 × 12 = 720 N. A Marta sente-se mais pesada."
    resolucao: "Com o sentido positivo para cima: N − P = m × a, logo N = m (g + a) = 60 × (10 + 2,0) = 720 N."

  - tipo: escolha
    titulo: "A meio da viagem"
    enunciado: "Agora o elevador sobe com velocidade constante. O que marca a balança?"
    competencia: f11-mov-tipos
    opcoes:
      - { id: igual, texto: "600 N, o valor do peso." }
      - { id: mais, texto: "Mais de 600 N, porque o elevador continua a subir." }
      - { id: menos, texto: "Menos de 600 N, porque o elevador já não está a acelerar." }
    resposta: igual
    erros:
      - quando: { escolheu: mais }
        mensagem: "Velocidade constante significa aceleração nula. Pela 1.ª lei de Newton, a resultante das forças é nula, mesmo a subir."
        conceito_errado: movimento-implica-forca
      - quando: { escolheu: menos }
        mensagem: "Sem aceleração, a resultante é nula: a força normal equilibra exatamente o peso."
        conceito_errado: movimento-implica-forca
    sucesso: "Isso mesmo. A subir ou parado, com velocidade constante a balança marca o peso."
    resolucao: "Com velocidade constante, a aceleração é nula. Pela 1.ª lei de Newton, a resultante é nula: N = P = 60 × 10 = 600 N."

  - tipo: numero
    titulo: "O elevador trava no último andar"
    enunciado: "Ainda a subir, o elevador trava: a velocidade passa de 3,0 m s⁻¹ para zero em 1,5 s, com aceleração constante. Quanto marca a balança durante a travagem?"
    competencia: f11-int-leis-newton
    visual:
      tipo: diagrama-forcas
      legenda: "A subir e a travar, a velocidade aponta para cima, mas a aceleração aponta para baixo. N será maior ou menor do que P?"
      aceleracao: baixo
      forcas:
        - { nome: "P", sentido: baixo, valor: 600 }
        - { nome: "N", sentido: cima }
    resposta: { valor: 480, tolerancia: 1, unidade: "N" }
    erros:
      - quando: { entre: [719, 721] }
        mensagem: "A subir e a travar, a velocidade diminui: a aceleração aponta para baixo, no sentido contrário ao da velocidade."
        conceito_errado: sentido-aceleracao-forca
      - quando: { entre: [599, 601] }
        mensagem: "Durante a travagem há aceleração, por isso a resultante não é nula."
        conceito_errado: peso-vs-normal
    dicas:
      - "Calcula primeiro a aceleração: a = Δv / Δt."
      - "a = (0 − 3,0) / 1,5 = −2,0 m s⁻²: aponta para baixo. Depois usa N − P = m × a."
    sucesso: "Certo: N = 60 × (10 − 2,0) = 480 N. A Marta sente-se mais leve."
    resolucao: "a = Δv ÷ Δt = (0 − 3,0) ÷ 1,5 = −2,0 m s⁻² (aponta para baixo). N = m (g + a) = 60 × (10 − 2,0) = 480 N."

revelacao:
  titulo: "A viagem toda, num gráfico"
  visual:
    tipo: grafico
    descricao: "Gráfico velocidade-tempo do elevador: acelera até 3,0 m/s em 1,5 s, sobe com velocidade constante e trava em 1,5 s"
    legenda: "A balança marca mais quando a aceleração aponta para cima, o peso quando a velocidade é constante, e menos quando a aceleração aponta para baixo."
    eixo_x: { rotulo: "Tempo / s", min: 0, max: 8, marcas: [0, 1.5, 6, 7.5] }
    eixo_y: { rotulo: "Velocidade / m s⁻¹", min: 0, max: 4.2, marcas: [3] }
    series:
      - nome: "Velocidade"
        cor: fisica
        pontos: [[0, 0], [1.5, 3], [6, 3], [7.5, 0]]
    zonas:
      - { de: 0, ate: 1.5, texto: "720 N" }
      - { de: 1.5, ate: 6, texto: "600 N" }
      - { de: 6, ate: 7.5, texto: "480 N" }
---

A balança não mede o peso: mede a **força normal**. Pela 2.ª lei de Newton, com o sentido positivo para cima:

**N − P = m × a**, logo **N = m (g + a)**

- **A arrancar para cima** (a = +2,0 m s⁻²): N = 60 × 12 = **720 N**. Sentes-te mais pesado.
- **Velocidade constante** (a = 0): N = P = **600 N**. Não importa se o elevador sobe, desce ou está parado.
- **A travar a subir** (a = −2,0 m s⁻²): N = 60 × 8 = **480 N**. Sentes-te mais leve.

O que conta é o sentido da **aceleração**, não o da velocidade.
