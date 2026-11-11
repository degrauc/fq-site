---
titulo: "Frascos sem rótulo"
resumo: "Usa o teste de chama para descobrir o que há em frascos sem rótulo. Descobre também onde é que este teste falha."
ano: 10
dificuldade: 3
minutos: 10
autoria: ia
revisto: false
notas_internas: "Nível exame. AL do teste de chama (q10-eletroes-teste-chama)."

enunciado: "No laboratório da escola apareceram frascos sem rótulo. Cada um tem o cloreto de um destes metais: lítio, sódio, potássio, cálcio, cobre ou estrôncio. Primeiro fizeste o teste de chama a sais conhecidos (os **padrões**). Depois testaste uma pequena amostra de cada frasco, com um fio limpo."
dados:
  titulo: "Cor da chama dos padrões"
  valores:
    - "Lítio: vermelho-carmim"
    - "Sódio: amarelo-alaranjado"
    - "Potássio: violeta"
    - "Cálcio: vermelho-alaranjado"
    - "Cobre: verde-azulado"
    - "Estrôncio: vermelho-carmim"
  nota: "Sem amostra, a chama do bico de Bunsen é azul, quase invisível."

passos:
  - tipo: associar
    titulo: "O que há em cada frasco?"
    enunciado: "Compara a cor de cada chama com a dos padrões. Em cada frasco, que metal há?"
    competencia: q10-eletroes-teste-chama
    rotulo_escolha: "O frasco tem"
    itens:
      - { id: a, rotulo: "Frasco A · chama amarelo-alaranjada", visual: { tipo: chama, cor: amarelo-alaranjado, descricao: "Chama amarelo-alaranjada, muito intensa" } }
      - { id: b, rotulo: "Frasco B · chama verde-azulada", visual: { tipo: chama, cor: verde-azulado, descricao: "Chama verde-azulada" } }
      - { id: c, rotulo: "Frasco C · chama violeta", visual: { tipo: chama, cor: violeta, descricao: "Chama violeta, pouco intensa" } }
      - { id: d, rotulo: "Frasco D · chama vermelho-carmim", visual: { tipo: chama, cor: vermelho-carmim, descricao: "Chama vermelho-carmim" } }
    opcoes:
      - { id: li, texto: "Lítio" }
      - { id: na, texto: "Sódio" }
      - { id: k, texto: "Potássio" }
      - { id: ca, texto: "Cálcio" }
      - { id: cu, texto: "Cobre" }
      - { id: sr, texto: "Estrôncio" }
      - { id: li-ou-sr, texto: "Lítio ou estrôncio (só pela cor não se sabe)" }
    resposta: { a: na, b: cu, c: k, d: li-ou-sr }
    erros:
      - quando: { item: d, escolheu: [li, sr] }
        mensagem: "Olha bem para os padrões: o lítio **e** o estrôncio dão os dois uma chama vermelho-carmim. Só pela cor, não dá para escolher um deles."
        conceito_errado: limitacoes-teste-chama
      - quando: { item: d, escolheu: ca }
        mensagem: "O cálcio dá uma chama vermelho-**alaranjada** (cor de tijolo), não vermelho-carmim."
        conceito_errado: limitacoes-teste-chama
    dicas:
      - "Há duas cores que aparecem duas vezes na tabela de padrões? Há uma."
    sucesso: "Certo! A é sódio, B é cobre e C é potássio. O frasco D fica por decidir: o lítio e o estrôncio dão a mesma cor."
    resolucao: "Comparando com os padrões: amarelo-alaranjado é sódio, verde-azulado é cobre e violeta é potássio. O vermelho-carmim do frasco D tanto pode ser lítio como estrôncio, porque os dois padrões dão essa cor. O teste de chama, só por si, não os distingue."

  - tipo: escolha
    titulo: "De onde vem a cor?"
    enunciado: "Qual é a explicação para a chama ficar colorida quando a amostra entra nela?"
    competencia: q10-eletroes-espectro-hidrogenio
    opcoes:
      - { id: emissao, texto: "A energia da chama excita os eletrões. Quando voltam a níveis de menor energia, emitem radiação. Parte dessa radiação é visível e tem energias próprias do elemento." }
      - { id: absorcao, texto: "Os eletrões absorvem parte da luz da chama, e vemos a cor da luz que não foi absorvida." }
      - { id: ionizacao, texto: "A chama arranca os eletrões ao metal, e são os eletrões livres que brilham." }
      - { id: combustao, texto: "O sal arde com o oxigénio do ar, e a cor é a da chama dessa combustão." }
    resposta: emissao
    erros:
      - quando: { escolheu: absorcao }
        mensagem: "A cor que vês é luz **emitida** pela amostra, não a luz que sobra depois de uma absorção. A chama ilumina mais com a amostra lá dentro, não menos."
        conceito_errado: emissao-vs-absorcao
      - quando: { escolheu: ionizacao }
        mensagem: "Para haver cor, os eletrões não têm de sair do átomo. Basta subirem de nível (excitação) e depois voltarem a descer."
        conceito_errado: excitar-vs-ionizar
      - quando: { escolheu: combustao }
        mensagem: "O cloreto de sódio não é um combustível e não arde. A chama só lhe fornece energia."
        conceito_errado: cor-chama-combustao
    dicas:
      - "A energia do eletrão é quantizada. O que acontece quando um eletrão excitado volta a um nível de menor energia?"
    sucesso: "Isso mesmo: a cor é luz emitida quando os eletrões voltam a níveis de menor energia."
    resolucao: "A chama fornece energia e os eletrões passam para níveis de maior energia (estados excitados). Quando voltam a níveis de menor energia, emitem fotões com energias que correspondem às diferenças entre níveis. Como esses níveis são próprios de cada elemento, a luz emitida também é. A cor que vemos vem da parte visível dessa radiação."

  - tipo: escolha
    titulo: "O cloro ou o metal?"
    enunciado: "Um colega diz: «Todas as amostras eram cloretos. A cor deve vir do cloro.» Qual é o melhor argumento contra a ideia dele?"
    competencia: q10-eletroes-teste-chama
    opcoes:
      - { id: cores-diferentes, texto: "Todos os frascos tinham cloro e, mesmo assim, deram cores diferentes. Se a cor viesse do cloro, seriam todas iguais." }
      - { id: intensidade, texto: "A chama do frasco A foi muito mais intensa do que as outras, por isso a cor vem do sódio." }
      - { id: sem-amostra, texto: "Sem amostra a chama é azul, e o cloro também é azul." }
      - { id: razao, texto: "O colega tem razão: todas as amostras tinham cloro e todas deram cor." }
    resposta: cores-diferentes
    erros:
      - quando: { escolheu: intensidade }
        mensagem: "A intensidade não diz de que elemento vem a luz. O que interessa é comparar amostras com o mesmo anião (Cl⁻) e metais diferentes."
        conceito_errado: cor-vem-do-catiao
      - quando: { escolheu: sem-amostra }
        mensagem: "A chama azul sem amostra vem da combustão do gás do bico de Bunsen, não do cloro. Repara no que muda de frasco para frasco."
        conceito_errado: cor-vem-do-catiao
      - quando: { escolheu: razao }
        mensagem: "Se o responsável fosse o cloro, todos os cloretos dariam a mesma cor. Não foi isso que aconteceu."
        conceito_errado: cor-vem-do-catiao
    dicas:
      - "O que têm em comum todas as amostras? E o que muda de uma para outra?"
    sucesso: "Exato: o anião era sempre o mesmo e a cor mudou. Quem decide a cor é o catião metálico."
    resolucao: "Todas as amostras tinham o mesmo anião (Cl⁻), mas os metais eram diferentes, e as cores também. Se a cor viesse do cloro, seria sempre a mesma. Por isso, a cor vem do elemento metálico (do catião)."

  - tipo: escolha
    titulo: "Uma chama que esconde outra"
    enunciado: "O último frasco, E, tem uma mistura de NaCl e KCl, mas isso não está escrito em lado nenhum. A chama fica amarelo-alaranjada, igual à do frasco A. Que conclusão se pode tirar?"
    competencia: q10-eletroes-teste-chama
    visual: { tipo: chama, cor: amarelo-alaranjado, descricao: "Chama amarelo-alaranjada, muito intensa", legenda: "Frasco E" }
    opcoes:
      - { id: so-sodio, texto: "O frasco E só tem sódio." }
      - { id: encobre, texto: "Há sódio, mas não se pode garantir que não há potássio: a luz amarela do sódio, muito intensa, encobre o violeta do potássio." }
      - { id: nao-emite, texto: "Na presença de sódio, os eletrões do potássio deixam de ser excitados pela chama." }
      - { id: reagiram, texto: "O KCl e o NaCl reagiram e formaram um composto que só dá cor amarela." }
    resposta: encobre
    erros:
      - quando: { escolheu: so-sodio }
        mensagem: "Há sódio, sim. Mas uma cor muito intensa pode esconder outra mais fraca. Não poder ver o violeta não prova que não há potássio."
        conceito_errado: limitacoes-teste-chama
      - quando: { escolheu: nao-emite }
        mensagem: "Cada elemento emite a sua radiação independentemente dos outros. O potássio continua a emitir, mas a luz do sódio é muito mais intensa."
        conceito_errado: limitacoes-teste-chama
      - quando: { escolheu: reagiram }
        mensagem: "Os dois sais não reagem entre si. Na chama, cada elemento emite a sua própria radiação."
        conceito_errado: limitacoes-teste-chama
    dicas:
      - "Lembra-te de como eram as chamas dos frascos A e C: uma muito intensa, outra fraca."
    sucesso: "Certo! É por isto que o sódio é o grande inimigo do teste de chama: basta um pouco, mesmo como impureza, para pintar a chama de amarelo."
    resolucao: "Os dois elementos emitem, mas a emissão do sódio no visível é muito mais intensa e encobre a cor violeta do potássio. Pela cor, só se pode concluir que há sódio. Não se pode concluir que não há potássio. É também por isso que o fio tem de estar bem limpo: uma impureza de sódio estraga o ensaio."

  - tipo: escolha
    titulo: "Lítio ou estrôncio?"
    enunciado: "Voltemos ao frasco D, de chama vermelho-carmim. Como se pode decidir se tem lítio ou estrôncio?"
    competencia: q10-eletroes-espectros-elementos
    opcoes:
      - { id: espetroscopio, texto: "Observar a chama com um espetroscópio e comparar as riscas do espetro de emissão com as dos padrões de lítio e de estrôncio." }
      - { id: mais-amostra, texto: "Repetir o teste com mais amostra, para a cor ficar mais intensa e mais fácil de distinguir." }
      - { id: continuo, texto: "Observar com um espetroscópio: o lítio dá um espetro contínuo e o estrôncio um espetro de riscas." }
      - { id: temperatura, texto: "Medir a temperatura da chama: o elemento cuja chama fica mais quente é o estrôncio." }
    resposta: espetroscopio
    erros:
      - quando: { escolheu: mais-amostra }
        mensagem: "Mais amostra dá uma chama mais intensa, mas com a mesma cor. Os dois continuam a parecer iguais à vista."
        conceito_errado: espetro-riscas-elemento
      - quando: { escolheu: continuo }
        mensagem: "Os átomos dos dois elementos dão espetros de **riscas** (descontínuos). O que os distingue é a posição das riscas, que é própria de cada elemento."
        conceito_errado: espetro-riscas-elemento
      - quando: { escolheu: temperatura }
        mensagem: "A cor não tem a ver com a temperatura da chama. Tem a ver com os níveis de energia dos eletrões de cada elemento."
        conceito_errado: espetro-riscas-elemento
    dicas:
      - "O olho vê a mistura de todas as cores emitidas. Que aparelho separa essa luz nas suas riscas?"
    sucesso: "Isso mesmo! O espetro de riscas é como uma impressão digital: dois elementos podem dar a mesma cor à vista, mas nunca têm as mesmas riscas."
    resolucao: "A cor que o olho vê junta todas as radiações visíveis emitidas. Um espetroscópio separa essa luz e mostra o espetro de emissão, que é de riscas e próprio de cada elemento. Comparando as riscas do frasco D com as dos padrões, sabe-se se é lítio ou estrôncio."

revelacao:
  titulo: "Cada elemento tem a sua luz"
  visual: { tipo: chama, cor: vermelho-carmim, descricao: "Chama vermelho-carmim", legenda: "Lítio ou estrôncio? À vista são iguais. No espetroscópio, não." }
---

No teste de chama, a energia da chama **excita** os eletrões dos átomos do metal. Quando voltam a níveis de menor energia, **emitem** radiação com energias próprias do elemento. A cor que vemos é a parte visível dessa radiação.

- A cor vem do **catião metálico**: cloretos de metais diferentes dão cores diferentes.
- O teste é **rápido e barato**, mas tem limites:
  - elementos diferentes podem dar cores parecidas (lítio e estrôncio);
  - uma emissão intensa encobre outra mais fraca (o amarelo do sódio esconde o violeta do potássio). Por isso o fio tem de estar bem limpo;
  - só serve para alguns metais, e a cor é avaliada a olho, por isso é subjetiva.
- Para identificar um elemento com segurança, usa-se um **espetroscópio**. O espetro de emissão de cada elemento é um espetro de riscas único, como uma impressão digital.
