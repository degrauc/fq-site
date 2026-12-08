# FQ em Jogo: contexto para conversas de produto

> Documento de contexto para uma conversa de **visão de produto** (por exemplo, numa sessão do Claude Code dedicada a isso).
> Escrito a 3 de novembro de 2026. Os aspetos técnicos estão em `CLAUDE.md`; aqui está o **porquê** das decisões.
> Quem usar este documento para decidir algo deve acrescentar a decisão à secção "Registo de decisões", no fim.

## 1. O produto numa frase

Exercícios gamificados de **Física e Química A** (10.º e 11.º ano, ensino secundário português), resolvidos passo a passo, que **diagnosticam os pontos fortes e fracos de cada aluno e escolhem o exercício seguinte** a partir disso.

- **Equipa:** a autora do projeto (não é programadora a tempo inteiro) e o D, cofundador.
- **Nome:** "deGRAU °C", domínio degrauc.com (decidido a 3 nov. 2026, ver registo de decisões; antes "FQ em Jogo", depois brevemente "Degrau CT").

## 2. Para quem

| | Quem | O que quer |
|---|---|---|
| **Utilizadores** | Alunos de 15–17 anos de FQ A | Exercícios **no momento em que estudam**, sobre a matéria que estão a dar; perceber onde falham; que seja divertido |
| **Quem paga** | Pais | Que o filho melhore (sobretudo no exame nacional) |
| **Possíveis aliados** | Professores | Exercícios alinhados com o programa, links diretos para um capítulo |

**Restrição importante:** os utilizadores são **menores**. Privacidade é um requisito de produto, não só técnico (RGPD; em Portugal, a idade de consentimento digital é 13 anos).

## 3. A aposta (o diferencial)

**Personalização baseada em diagnóstico.** Cada passo de cada exercício está ligado a uma **competência oficial** (das Aprendizagens Essenciais) e tem **erros comuns** previstos. Quando o aluno erra, o sistema não regista só "errou": regista **que erro conceptual** cometeu (por ex. "esquece que a água do gelo derretido também aquece", "confunde a polaridade das ligações com a da molécula").

Com isso o perfil mostra:
- uma percentagem por competência (109 competências);
- os **erros que o aluno repete**;
- recomendações com motivo explícito: *"Trabalha um erro frequente: …"*, *"Para treinar: … · 35%"*.

A equipa acredita que a inovação está aqui, e que a IA pode reforçá-la no futuro (personalização e criação de exercícios).

## 4. Objetivos do MVP

Validar três hipóteses, **antes** de investir em contas, base de dados ou pagamentos:
1. Os alunos **gostam** de resolver os exercícios.
2. Os alunos **voltam** por iniciativa própria.
3. Há **intenção de pagar** (testada com a secção "Passe Exame — em breve" e um botão cujos cliques se contam).

**Nenhuma destas hipóteses foi ainda testada com alunos reais** (ver secção 7).

## 5. Decisões tomadas, e porquê

| Decisão | Porquê | Alternativa rejeitada |
|---|---|---|
| **Website, não app** | Nada para instalar; mais rápido de testar | App móvel |
| **Desktop-first** (funciona em telemóvel) | Preferência da equipa: os alunos estudam ao computador | Mobile-first (estava no plano inicial) |
| **Sem narrativa de detetive** | A equipa não quer depender de uma história; o divertido deve vir de resolver e aprender | Casos estilo Murdle (conceito inicial) |
| **Sem "desafio da semana"** | Os alunos procuram exercícios quando estão a estudar e querem-nos logo, não ao ritmo de um por semana | Lançamento semanal por email |
| **Escolher por ano → componente → capítulo, ou aleatório** | É assim que o aluno pensa ("estou no 11.º, Química, ácido-base"); pesquisa sobre a Lei de Hick e sinais de clicabilidade levou ao desenho em blocos grandes + cartões | Lista única de filtros e capítulos (achada confusa e pouco convidativa) |
| **Perfil guardado no browser (fase A)** | Testa a personalização sem contas, sem base de dados e sem dados pessoais de menores num servidor | Contas desde o início (fase B) |
| **Contas e base de dados (fase B) "em breve"** | Necessário para o perfil seguir o aluno entre dispositivos e para a equipa ver dados por aluno | — |
| **Regras simples para a percentagem e as recomendações** | Explicáveis a alunos, pais e professores; a página de perfil mostra como se calcula | IA nas recomendações desde já |
| **IA, por agora, só para escrever exercícios** | Resolve o maior gargalo (conteúdo) sem enviar dados de alunos a terceiros | IA a falar com os alunos em tempo real (adiada para a fase B: custo, privacidade de menores, risco de erros) |
| **Botão "Ver resolução"** | Um aluno bloqueado não pode ficar preso; custa as estrelas e conta 0% na competência, para o diagnóstico continuar honesto | Sem saída (era o comportamento anterior) |
| **Ilustrações e gráficos** | Ajudam a perceber a matéria de forma visual; regra: um desenho num passo ajuda a pensar mas nunca dá a resposta | Só texto |
| **7 exercícios de IA publicados sem revisão de especialista** | Decisão da equipa, para avançar | Rever primeiro / publicar com aviso "Em teste" |

## 6. Estado atual (3 nov. 2026)

**Construído e a funcionar no computador da autora:**
- Página principal; painel de desafios (ano/componente/capítulo + exercício aleatório); página de cada desafio; página "O meu perfil".
- **8 desafios, 27 passos**, 1 por cada um dos 7 temas do programa (7 escritos por IA, 1 pela autora).
  - Cobrem **9 dos 19 capítulos** (subtemas) e uma fração pequena das **109 competências**.
- Mecânicas: passos que desbloqueiam, feedback imediato, dicas que custam estrelas (★★★), erros comuns diagnosticados (39 tipos de erro), resolução explicada, revelação final com ilustração.
- Mapa de competências com base nas **Aprendizagens Essenciais de março de 2026** (DGE). Não se sabe ainda a partir de que ano letivo se aplicam.

**Ainda não existe:**
- Site online (só corre em `localhost`; não há GitHub nem Vercel).
- Analytics (planeado: Umami, sem cookies). **Sem isto não há forma de medir os objetivos do MVP.**
- Email (planeado: Brevo). O propósito do email ficou em aberto quando o "desafio da semana" caiu.
- Contador de cliques do "Passe Exame".
- Política de privacidade.
- Qualquer teste com alunos reais.

## 7. Limitações e riscos conhecidos

- **Conteúdo é o gargalo.** A personalização só mostra valor com vários exercícios por competência. Com 8 exercícios, as recomendações acabam por repetir exercícios já feitos.
- **Qualidade científica não revista.** 7 de 8 exercícios foram gerados por IA e publicados sem revisão de um professor.
- **O perfil vive num só browser.** Perde-se ao trocar de dispositivo ou limpar o browser. A equipa não vê dados por aluno.
- **As respostas estão no código da página.** Um aluno curioso consegue encontrá-las. Aceitável para o MVP; não aceitável se houver prémios ou rankings.
- **As regras de pontuação são escolhas razoáveis, não validadas:** cada erro tira 25%, cada dica 15%, ≥75% = dominada, <40% = a treinar.
- **Sem distribuição definida.** Não há plano de como os primeiros alunos chegam ao site.

## 8. Perguntas em aberto

**Proposta de valor e posicionamento**
- Qual é o momento de uso principal: estudo do dia a dia, véspera de teste, ou preparação para exame?
- Quem é o concorrente real (explicações, livros de exercícios, YouTube, outras plataformas) e porque é que um aluno escolheria isto?
- "Desafios" ou "Exercícios"? (Os alunos procuram "exercícios".)
- Nome definitivo.

**Validação do MVP**
- Como chegam os primeiros 20–50 alunos (escolas, professores, redes sociais, explicadores)?
- Que métricas, concretamente, provam "gostam", "voltam" e "querem pagar"? Com que limiares?
- Como medir "voltam" sem cookies nem contas?

**Negócio**
- O que inclui o "Passe Exame" e quanto custa? Assinatura ou pagamento único?
- Os pais pagam: como se lhes mostra valor (relatório de progresso? comparação com o exame?)
- Há espaço para um produto para escolas/professores?

**Produto**
- A sequência semanal (no topo da página principal) faz sentido, ou deve ser substituída por algo ligado à matéria?
- Para que serve o email agora?
- Quando passar para a fase B (contas)? Que sinal do MVP justifica esse investimento?
- Que papel exato deve ter a IA na fase B: dicas personalizadas, explicação do erro, exercícios gerados por aluno? Com que salvaguardas para menores?

**Conteúdo**
- Quem escreve e quem revê os próximos ~100 exercícios? Com que ritmo?
- Prioridade: cobrir todos os capítulos, ou aprofundar os mais pesados no exame?
- Criar um processo de revisão (professor parceiro?) antes de escalar.

## 9. Como usar este documento numa sessão de produto

- O objetivo dessa sessão é **pensar e decidir**, não programar. Não deve alterar código.
- Usa o site para perceber o produto: `npx astro dev --background` e abre http://localhost:4321.
- Ficheiros úteis para ler: `CLAUDE.md` (decisões técnicas), `src/data/competencias.json` (mapa do programa), `src/content/desafios/*.md` (exemplos de exercícios), `src/lib/mestria.ts` e `src/lib/recomendacao.ts` (as regras de personalização).
- Regista cada decisão de produto na secção seguinte, com data e motivo, para as sessões de desenvolvimento a seguirem.

## 10. Registo de decisões de produto

| Data | Decisão | Motivo | Quem |
|---|---|---|---|
| 2026-11-03 | *(as decisões tomadas até aqui estão na secção 5)* | | |
| 2026-11-03 | Publicar o site online para testar com alunos reais | Nenhuma das hipóteses do MVP pode ser validada só em `localhost` | Equipa |
| 2026-11-03 | Visão de longo prazo: várias disciplinas, pelo menos Matemática e Biologia (e Geologia) além de FQ | O produto deve ser uma plataforma de exercícios personalizados para o secundário, não só para FQ | Equipa |
| 2026-11-03 | O primeiro teste com alunos é só com FQ; outras disciplinas entram depois de validar o formato | Validar o formato (passos + diagnóstico) numa disciplina antes de multiplicar o problema do conteúdo; se o teste falhar, sabe-se que é o formato e não a falta de conteúdo | Equipa |
| 2026-11-03 | Escolher um nome que não esteja ligado a uma disciplina antes de publicar (nome por decidir) | Mudar de nome depois de haver links partilhados por professores e alunos custa caro | Equipa |
| 2026-11-03 | Nome: **Degrau CT**, por agora | "Degrau" evoca o passo a passo; "CT" (Ciências e Tecnologias) diz para quem é. Risco conhecido: prende a marca ao curso de CT (a Matemática A também é de Socioeconómicas, e Português é de todos); a rever se o produto crescer para lá de Ciências | Equipa |
| 2026-11-03 | O site mostra as disciplinas por onde escolher: FQ (a funcionar) e Matemática A ("em breve"). Biologia e Geologia ainda não aparece | Mostrar ao aluno que a plataforma vai além de FQ; os cliques em Matemática A medem o interesse por uma segunda disciplina | Equipa |
| 2026-11-03 | Nome final: **deGRAU °C**, domínio **degrauc.com** (substitui "Degrau CT") | Jogo de palavras: "degrau" (o passo a passo) e "grau" (graus Celsius em Física, graus de ângulos e de polinómios em Matemática). Deixa de ter a sigla de um curso no nome. Escreve-se com o símbolo de grau (°, U+00B0), não com o ordinal (º). Em 3 nov. 2026 o domínio .com estava livre | Equipa |
| 2026-11-04 | Domínio degrauc.com comprado no Cloudflare; o site fica alojado na Vercel | O Cloudflare vende ao preço de custo e dá reencaminhamento de email grátis | Equipa |
| 2026-11-04 | Email de contacto, por agora: odegrauc@gmail.com (a usar também na página de privacidade) | Grátis e imediato; passar para um endereço @degrauc.com quando se contactarem escolas e pais | Equipa |
| 2026-11-04 | Site online em https://www.degrauc.com (degrauc.com redireciona). Código no GitHub, em degrauc/fq-site (privado, organização "degrauc"); alojamento na Vercel Pro; DNS no Cloudflare **sem proxy** (nuvem cinzenta) | Repositório privado para não expor as respostas; a Vercel Hobby não publica repositórios privados de organizações e não permite uso comercial; o proxy do Cloudflare duplica o que a Vercel já faz e interfere com o HTTPS, a cache e a proteção contra bots | Equipa |
| 2026-11-11 | Os passos continuam a desbloquear por ordem, mas cada passo tem um botão "Saltar passo": o seguinte desbloqueia e o saltado fica aberto para voltar. O desafio só termina quando todos os passos estão resolvidos (ou com a resolução vista). Saltar não regista nada no perfil | Ficar preso num passo era frustrante; a ordem mantém-se para os passos seguintes não revelarem as respostas dos anteriores antes de tempo | Equipa |
| 2026-11-11 | Nos passos de associar, as opções são botões ("chips") dentro de cada cartão, em vez de um menu de seleção | O menu escondia as opções e era pouco prático, sobretudo com textos longos | Equipa |
| 2026-11-11 | O botão "Ver resolução" está sempre visível, desde o início de cada passo (antes só aparecia depois de uma resposta errada). Continua a deixar o aluno com 0 ★ e a contar 0% na competência | O aluno deve poder ver a solução quando quiser, sem ter de errar de propósito para a desbloquear | Equipa |
| 2026-11-11 | Ao concluir um passo, a página já não avança sozinha: o passo seguinte desbloqueia e aparece um botão ("Passo seguinte ↓", "Voltar ao passo N ↑" ou, no fim, "Ver resultado ↓"). Saltar um passo continua a levar ao seguinte | É o aluno que decide quando avança (por exemplo, para ler com calma o feedback e a resolução) | Equipa |
| 2026-11-12 | Estilo visual limpo, ao estilo Apple: fundo cinzento muito claro, cartões brancos sem contorno, letra Inter, um só azul para ações; as cores das disciplinas só nos quadrados-marcadores | O estilo anterior parecia "feito por IA" (pastéis, comprimidos, cartões que saltam). Antes foram exploradas 4 direções (caderno, instrumento, arcada, risografia), que não agradaram, e uma com pastas coloridas ao estilo Notion, achada demasiado infantil | Autora |
| 2026-11-12 | Haverá um **ranking entre alunos**, o que obriga a ter **contas** (antecipa a fase B, que estava prevista só depois de validar o MVP) | Tornar o site mais competitivo e "gamificado". Consequência: as respostas passam a ser verificadas no servidor (se as soluções ficarem na página, o ranking é trivial de falsear), e é precisa uma página de privacidade antes da primeira conta | Equipa |
| 2026-11-12 | Ranking em **grupos** (turma ou grupo de amigos, entra-se com um código) **e** um ranking geral | Comparar-se com colegas motiva mais do que com desconhecidos e funciona mesmo com poucos alunos no site | Equipa |
| 2026-11-12 | O aluno **escolhe o nome** que aparece no perfil e no ranking. Proteções propostas: filtro de palavrões, 3–20 caracteres sem emails nem links, botão "Denunciar nome" (o nome fica escondido até a equipa o ver), aviso "Não uses o teu nome completo" | Liberdade para o aluno; os utilizadores são menores e o ranking geral é visto por desconhecidos | Equipa |
| 2026-11-12 | A conta **não é obrigatória**: o site continua a funcionar sem conta; a conta serve para entrar no ranking e guardar o progresso entre dispositivos | Obrigar a criar conta à entrada afasta alunos e estraga o teste do MVP ("gostam?", "voltam?") | Equipa |
| 2026-11-12 | Entrada na conta com **email e palavra-passe** (o email serve para confirmar a conta e recuperar a palavra-passe) | Preferência da equipa | Equipa |
| 2026-11-12 | **Muda o critério do ranking: passa a ser de utilização.** Todos os dias há um **desafio diário**; cada vez que o aluno o resolve, sobe no ranking (máximo 1 ponto por dia). Substitui a ideia de pontuar estrelas. Mantêm-se os grupos + ranking geral, o nome escolhido, a conta opcional e a palavra-passe | Premiar voltar todos os dias, que é uma das hipóteses do MVP ("voltam?"). Como só se ganha 1 ponto por dia, a batota não dá vantagem: deixa de ser obrigatório tirar as soluções da página; o servidor só garante um ponto por conta por dia | Equipa |
| 2026-11-12 | O desafio diário é um **extra**: todos os desafios continuam disponíveis a qualquer hora em "Desafios". Não contraria a decisão "sem desafio da semana", cujo motivo era não obrigar os alunos a esperar por exercícios | Os alunos querem exercícios quando estudam; o diário dá um motivo para voltar sem tirar nada | Equipa |
| 2026-11-12 | O desafio diário é **o mesmo para todos** e é sempre um **desafio novo**, escrito para esse dia (não sai dos desafios já publicados) | Dá para falar dele com os colegas e é justo para o ranking; ser novo dá mais motivo para voltar. Consequência: é preciso um desafio novo e revisto por dia (cerca de 30 por mês); hoje há 8 no total | Equipa |
| 2026-11-12 | Para o ranking, conta **concluir** o desafio diário (todos os passos resolvidos ou com a resolução vista), com qualquer número de estrelas | O ranking premeia voltar; um aluno com dificuldades também sobe por aparecer | Equipa |
| 2026-11-12 | O ranking conta **todos os desafios diários concluídos desde sempre** (não recomeça) | Preferência da equipa | Equipa |
| 2026-11-12 | **Só alunos com conta** participam no desafio diário. Os outros desafios continuam abertos a todos, sem conta | O diário é o motivo para criar conta; o resto do site continua sem barreira de entrada | Equipa |
| 2026-11-12 | O dia muda à **meia-noite de Lisboa**; o desafio de um dia só dá ponto nesse dia | Regra simples e igual para todos | Equipa |
| 2026-11-12 | Página de privacidade publicada em /privacidade (ligada no rodapé), escrita para alunos de 15 anos, com uma secção formal para pais; descreve só o que o site faz hoje. As fontes (Inter, IBM Plex Mono) passam a ser servidas pelo próprio site, em vez da Google Fonts | Os utilizadores são menores e a página era obrigatória antes de qualquer teste alargado e da primeira conta. Com as fontes da Google, cada visita enviava o IP do aluno à Google; servidas pelo site, a única empresa externa que recebe dados técnicos é a Vercel (alojamento). A página tem de ser atualizada antes da primeira conta | Equipa |
| 2026-11-12 | **"As minhas pastas"** (/pastas): o aluno cria pastas (nome + cor) e guarda lá desafios (botão "Guardar" em cada desafio) e notas escritas. Começa com uma pasta "Guardados". Fica só no browser, como o progresso. As pastas são coloridas, em forma de pasta de arquivo: a única zona colorida do site | Dá ao aluno um motivo para voltar e um sítio para organizar o estudo à sua maneira. A cor é escolhida pelo aluno e fica contida nesta página, por isso não contraria o estilo limpo do resto do site | Autora |
| 2026-11-13 | **Sem grupos, por agora**: só há o ranking geral (substitui a decisão de 2026-11-12 sobre grupos). A estrutura da base de dados permite acrescentá-los mais tarde sem mexer no que existe | Simplificar a primeira versão | Equipa |
| 2026-11-13 | O desafio diário **depende do ano (10.º/11.º) e da disciplina** do aluno. O aluno indica o ano e as disciplinas no perfil. Consequência para o conteúdo: em FQ são 2 desafios novos por dia (um por ano), cerca de 60 por mês | Um aluno do 10.º ainda não deu a matéria do 11.º | Equipa |
| 2026-11-13 | Confirmado: o ranking sobe por **concluir** o desafio diário; as estrelas não contam. As estrelas ficam guardadas só para a equipa analisar a dificuldade | O ranking premeia voltar | Equipa |
| 2026-11-13 | Regras da base de dados para aguentar mudanças: (1) acrescentar é barato, mudar identidades é caro, por isso as identidades ficam certas desde o início; (2) guardar factos (o que aconteceu), nunca pontuações: o ranking calcula-se a partir dos factos, e as regras podem mudar sem perder histórico; (3) o site fala com a base de dados por funções com nome fixo, e as tabelas por trás podem reorganizar-se | Pedido da equipa: a arquitetura não deve partir com as mudanças que vão acontecer | Equipa |
| 2026-11-13 | **Começa a secção de Matemática A** (/matematica), com duas partes: **Desafios** (o mesmo formato de passos e diagnóstico da FQ) e **Teoria** (/matematica/teoria). Cobre o **10.º, 11.º e 12.º ano** (o exame é no 12.º). Primeiro capítulo: **Trigonometria (11.º)**. Revê, em parte, a decisão de 3 nov. de testar primeiro só com FQ | Alargar a plataforma a uma segunda disciplina; a Trigonometria presta-se a desenhos que se mexem | Autora |
| 2026-11-13 | A Teoria de Matemática A é **interativa**: cada página tem desenhos/gráficos que o aluno mexe (a primeira: um círculo trigonométrico onde se arrasta o ponto *P*), mais texto e uma lista dos desafios dessa matéria. Os desafios ligam para a teoria da sua matéria | Perceber mexendo, não só lendo; liga a explicação à prática | Autora |
| 2026-11-13 | A Matemática A fica **visível já** no site publicado (o menu deixa de dizer "em breve"), mesmo antes de haver desafios revistos: as páginas mostram "Estamos a escrevê-los!" enquanto não houver conteúdo com `revisto: true` | Preferência da autora | Autora |
| 2026-11-13 | **Páginas de teoria com pouca leitura:** uma página é uma sequência de secções curtas (número, título, uma ideia-chave numa frase, um desenho ou interação), com um índice no topo. O texto corrido fica recolhido no fim, em "Resumo em texto". Há pequenos "Testa-te" dentro da teoria (não contam para o perfil). **Cor com significado:** seno sempre azul, cosseno sempre verde, tangente sempre amarelo-torrado, no texto e nos desenhos | A maioria dos alunos não lê texto corrido; percebe-se mais depressa vendo e mexendo. A cor aqui codifica uma ideia (não é decoração), por isso não contraria o estilo limpo de 12 nov. | Autora |
| 2026-11-13 | **Explicações (a testar):** há contas de explicador. Só a equipa marca uma conta como explicador (no painel do Supabase). O aluno liga-se ao explicador com um código que o explicador lhe dá; pode desligar-se quando quiser | Testar o site com explicadores. Explicadores são adultos com acesso a dados de menores: a equipa tem de saber quem são | Equipa |
| 2026-11-13 | O explicador **vê tudo sobre a aprendizagem do aluno** (perfil de competências, erros repetidos, tentativas, desafios diários) e **atribui desafios** da biblioteca, com prazo opcional. Não vê o email nem a palavra-passe | O diagnóstico por competência é o que torna o site útil a um explicador | Equipa |
| 2026-11-13 | Ao ligar-se a um explicador, o aluno **não tem de aceitar** nada; em vez disso, o perfil mostra uma informação sem botão ("O teu explicador, X, pode ver o teu progresso") e a política de privacidade explica-o | Decisão da equipa (sem pergunta de aceitação); o RGPD obriga a informar o aluno de quem vê os seus dados | Equipa |
| 2026-11-13 | **Calendário de sessões:** tanto o explicador como o aluno podem propor uma sessão (data, hora, link de videochamada); o outro aceita ou recusa. A aula decorre fora do site (Meet, Zoom…); pagamentos fora do site; **sem chat** dentro do site | Simples de construir; conversas privadas entre um adulto e um menor dentro da plataforma trazem responsabilidades de proteção de menores | Equipa |
| 2026-11-13 | **Prioridade:** primeiro o desafio diário + ranking (com contas); depois as explicações. As explicações precisam que o progresso do aluno esteja na base de dados (hoje está só no browser) | Ordem decidida pela equipa. Nota: as explicações testam outro cliente (explicadores e pais que já pagam explicações), além dos alunos | Equipa |
| 2026-11-13 | O perfil aceita alunos do **10.º, 11.º e 12.º**. FQ pode ser escolhida em qualquer um dos três anos (no 12.º, para preparar o exame). Por decidir na fase 4: que desafio diário de FQ recebe um aluno do 12.º (hipótese: revisão para o exame com desafios do 10.º e 11.º) | Matemática A vai até ao 12.º; alunos do 12.º estudam FQ para o exame | Equipa |
| 2026-11-13 | Com conta, passa para o servidor primeiro **só o progresso** (respostas, estrelas, desafios concluídos). As pastas e as notas ficam no browser por agora; passam numa fase seguinte, depois de decidir se o explicador vê as notas e de atualizar a página de privacidade | As notas são texto livre escrito por menores; o progresso é o que o ranking e o explicador precisam | Equipa |
| 2026-11-13 | As contas ficam **escondidas no site publicado** até estarem prontas (Brevo ligado, página de privacidade atualizada, Supabase Pro); só aparecem em `npm run dev` ou com PUBLIC_CONTAS=sim | Testar à vontade sem abrir contas a alunos antes de tempo | Equipa |
| 2026-11-19 | **Começa a Teoria de FQ** (/desafios/teoria, com o separador Desafios \| Teoria, como em Matemática A), no mesmo formato: secções curtas com uma ideia e um desenho, partes interativas, "Resumo em texto" recolhido e os desafios para praticar. Primeira página: **Ligação química** (10.º, 6 competências); hidrocarbonetos e grupos funcionais ficam numa segunda página, "Compostos de carbono" | Um formato só para as duas disciplinas; páginas curtas | Autora |
| 2026-12-07 | **A página de FQ organiza-se por capítulos.** O aluno escolhe o ano, depois a matéria (Física/Química), depois o capítulo; cada capítulo tem uma página (/desafios/capitulo/<id>) que junta **teoria, laboratório (AL) e exercícios**. Saem os separadores Desafios \| Teoria \| Laboratório em FQ (as listas antigas /desafios/teoria e /laboratorio levam para /desafios). Os "‹ voltar" da teoria, das AL e dos desafios levam ao capítulo. Matemática A usa a mesma lista e as mesmas páginas de capítulo, mas mantém (por agora) o separador Desafios \| Teoria | Quem estuda uma parte da matéria quer a teoria e os exercícios no mesmo sítio; menos informação de cada vez (escolhe-se um passo de cada vez) | Autora |
| 2026-12-08 | **O repositório degrauc/fq-site passa a público** (substitui a parte "privado" da decisão de 2026-11-04) | A conta da Vercel voltou ao plano Hobby, que não publica repositórios privados de organizações. Consequência: o código e as respostas dos desafios ficam visíveis a quem os procurar no GitHub; nunca guardar chaves ou palavras-passe no repositório (o histórico foi verificado: só há valores de exemplo em .env.example) | Autora |
