# Decisões de design (e porquê)

Este ficheiro regista as decisões de **design e de organização das páginas** do deGRAU °C e a
razão de cada uma, para que as próximas sessões (pessoas ou Claude) não as desfaçam sem querer.
As decisões de produto (o que se constrói e para quem) estão em `docs/visao-produto.md`.

**Antes de mudar o aspeto ou a organização de uma página, lê isto.** Se uma decisão tiver de mudar,
muda-a aqui também (com a data e a nova razão), em vez de a apagar.

---

## 1. Princípio de base: menos carga mental

**Decisão (dez. 2026):** cada ecrã mostra o mínimo de informação necessário naquele momento,
uma escolha de cada vez. Nada de textos secundários que não sejam essenciais (subtítulos,
contagens, etiquetas, barras de progresso repetidas). Os elementos que ficam devem ser
**grandes e apelativos**, só com menos conteúdo.

**Porquê:** a autora achou a página de desafios "com demasiada informação, psicologicamente
desagradável de olhar". Os alunos (15–17 anos) chegam para estudar uma parte da matéria; cada
coisa a mais no ecrã é mais uma decisão a tomar. A pesquisa confirma:
- *Progressive disclosure* (Nielsen Norman Group): mostrar primeiro o essencial e deixar o resto
  um clique mais abaixo melhora a aprendizagem, a eficiência e reduz erros.
- Lei de Hick: quanto mais opções visíveis, mais tempo e esforço para decidir; ajuda agrupar,
  filtrar e mostrar menos de cada vez.

**Como aplicar:** antes de acrescentar um texto de ajuda, um número ou uma etiqueta, pergunta se o
aluno precisa disso *agora*. Na dúvida, deixa de fora e propõe-o como opção.

**Exemplos do que já se tirou por esta razão:** o texto por baixo de "Teoria" e de "Laboratório";
"1 capítulo" / "X de Y feitos" no menu lateral; o tema por baixo de cada capítulo; as etiquetas
"Teoria"/"Laboratório", a barra de progresso e "6 exercícios" na lista de capítulos.

---

## 2. Organização de uma disciplina: por capítulos

**Decisão (dez. 2026):** a página de Física e Química A (`/desafios`) organiza-se por
**capítulos** (os subtemas do mapa de competências). O caminho é:
**ano → matéria (Física/Química) → capítulo**, e cada capítulo tem uma página própria
(`/desafios/capitulo/<id>`) que junta **teoria, laboratório (AL) e exercícios**.

**Porquê:** um aluno que estuda uma parte da matéria quer a explicação e a prática no mesmo
sítio; antes tinha de ir a três sítios (Desafios, Teoria, Laboratório). A ligação entre os três já
existia pelas competências, por isso não foi preciso mudar conteúdo.

**Consequências:**
- Saíram os separadores "Desafios | Teoria | Laboratório" em FQ. As listas antigas
  (`/desafios/teoria`, `/laboratorio`) redirecionam para `/desafios`.
- O "‹ voltar" de uma página de teoria, de uma AL ou de um desafio leva ao **capítulo**.
- O título da página passou de "Desafios" para "Física e Química A" (já não tem só desafios).
- Matemática A usa a mesma lista e as mesmas páginas de capítulo, mas **por agora mantém** o
  separador "Desafios | Teoria" (a autora só pediu a mudança para FQ).

**Código:** `src/lib/capitulos.ts`, `src/components/desafio/PainelDesafios.astro`,
`src/components/desafio/PaginaCapitulo.astro`.

### Alternativas experimentadas e postas de lado
Pela ordem em que foram testadas:
1. **Grelha de cartões de capítulos + filtros + lista dos 15 exercícios em cartões grandes**
   (a versão original): demasiada informação, 4 níveis de decisão no mesmo ecrã, cartões de alturas
   diferentes.
2. **Capítulos agrupados por ano/matéria, ainda em cartões:** mais arrumado, mas continuava pesado.
3. **Índice tipo manual (linhas que abrem ali mesmo, em acordeão):** melhor, mas mostrava tudo de
   uma vez.
4. **Botões segmentados "10.º ano | 11.º ano" e "Física | Química" por cima da lista:** a lógica
   estava certa, mas a autora achou feio e mal posicionado.
5. **Menu lateral** (a solução atual, ver secção 3).

Também se propôs (sugestão 1 da pesquisa, não escolhida por agora) um cartão
**"O teu próximo desafio"** no topo, ao estilo do caminho do Duolingo, usando
`src/lib/recomendacao.ts`. Fica como ideia para mais tarde: é a inovação do produto
(personalização), mas tira escolha a quem vem estudar um capítulo específico.

---

## 3. Menu lateral (ano × matéria)

**Decisão (dez. 2026):** à esquerda, um cartão branco com "10.º ano" e "11.º ano" como títulos bem visíveis (17px, negrito, cor escura; em cinzento pequeno e maiúsculas eram pouco visíveis)
e, por baixo de cada um, Física e Química. À direita, só os capítulos do bloco escolhido.
No telemóvel, o menu passa para cima, com os dois anos lado a lado.

**Pormenores e porquê:**
- **Cada matéria tem um ícone com a sua cor** (quadrado azul/verde num fundo suave da mesma cor)
  e a escolhida fica com o fundo suave da cor: vê-se logo onde se está, sem texto extra.
- **Só o nome**, sem contagens por baixo (secção 1).
- **Abre já com um bloco escolhido**: o último que o aluno usou (guardado no browser) ou, na
  primeira visita, o primeiro com capítulos. Assim nunca aparece um espaço vazio.
- A escolha fica também no endereço (`?ano=10&componente=quimica`), para se poder partilhar.
- O menu fica preso ao fazer scroll, logo abaixo da barra do topo (`top-24`).
- **Largura: 16,5rem (~264px)**, para cada nome caber numa só linha ("Atividades laboratoriais"
  incluído). **Porquê:** os sistemas de design usam menus laterais de ~220–320px (Apple: 320pt por
  defeito; Adobe Spectrum: "largo o suficiente para não parecer apertado") e recomendam que os nomes
  não passem para duas linhas (Material, Gestalt, Indigo, Apple: nomes curtos). Se um nome novo não
  couber, primeiro encurta-se o nome; só depois se alarga o menu.
- **Atividades laboratoriais** (só FQ, dez. 2026): um item próprio no fundo do menu, separado por
  uma linha, com um ícone de balão de laboratório e cores neutras (não é uma matéria). Mostra todas
  as AL, arrumadas por ano ("AL 1.2 Teste de chama"), cada uma abre a sua página. **Porquê:** as AL
  saem no exame e os alunos procuram-nas diretamente; dentro dos capítulos ficavam a 3 cliques.
  Continuam também dentro do capítulo a que pertencem (não é uma secção separada com separador,
  como antes: é só um atalho no menu).

---

## 4. Hierarquia do texto: navegação discreta, conteúdo em destaque

**Decisão (dez. 2026):**
- Texto do **menu lateral**: **16px, peso normal**; só a matéria escolhida a negrito.
- **Capítulos** (o conteúdo principal): **20px, negrito** (18px no telemóvel), linhas altas.

**Porquê:** a autora achou que o texto da coluna esquerda não devia ter mais destaque que o da
direita. Os sistemas de design põem a navegação ao nível do texto normal e dão o destaque ao
conteúdo:
- Apple (macOS): o texto das barras laterais usa o estilo *Body* (texto normal), não o de títulos.
- ServiceNow Horizon: texto normal 16px, títulos de conteúdo 20px.
Assim o olho vai primeiro para o que interessa (os capítulos), o que também reduz a carga mental.

---

## 5. Barra do topo (menu principal)

**Decisão (dez. 2026):** **64px de altura**, ligações a **16px** (15px no telemóvel), logótipo
"deGRAU °C" a 19px com o ícone a 24px.

**Porquê:** a autora achou a barra demasiado pequena para as proporções da página
(tinha ~52px e ligações a 13px). Valores de referência:
- Material Design: barra do topo com 64dp no computador (56dp no telemóvel).
- Outros sistemas de design: entre 56px e 70px de altura; ligações entre 14px e 20px.
16px segue a mesma regra da secção 4 (navegação = texto normal).

**Atenção:** a barra é a mesma em todas as páginas (`src/components/Cabecalho.astro`). Se mudar a
altura, confirmar os elementos "sticky" que ficam por baixo dela (por ex. o menu lateral).

---

## 6. Página de um capítulo

**Decisão (dez. 2026):** por esta ordem: **Teoria → Laboratório → Exercícios** (perceber, ver no
laboratório, praticar). Uma secção sem conteúdo não aparece. No topo: o nome do capítulo,
"X de Y exercícios feitos" e um botão **Começar exercícios** / **Continuar** (leva ao próximo por
fazer) / **Rever exercícios**. Os exercícios são linhas compactas: ○ por fazer ou ★★★ feito,
título, dificuldade e minutos.

**Porquê:** é aqui (e não na lista de capítulos) que a informação de progresso é útil; a lista
fica limpa (secção 1) e o detalhe aparece quando o aluno já escolheu o capítulo.

---

## 7. Coisas que se mantiveram de propósito

- **Botão azul "Exercício aleatório"** no topo da página de FQ: a autora quis mantê-lo como está
  (escolhe dentro da matéria aberta e, de preferência, um exercício ainda por fazer).
- **"N capítulos em breve"** recolhido por baixo da lista: mostra que há mais a caminho sem ocupar
  espaço.
- **Subtítulo "O que estás a estudar?"** por baixo do título da página.

---

## 8. Fórmulas: divisões na vertical

**Decisão (dez. 2026, pedido da autora):** as divisões escrevem-se **na vertical**, com o
numerador por cima e o denominador por baixo de um traço (como no caderno e no manual), e **não
na horizontal com "/"**. Por exemplo n = m ⁄ M aparece como m sobre M. Usar `fracao(num, den)` de
`src/lib/fracao.ts` (devolve HTML para `set:html`). Exceção: as unidades (g mol⁻¹, g cm⁻³) usam
expoentes negativos, como no manual.

Os valores com potências de dez não se partem a meio entre duas linhas: envolver em
`junto(...)` (mesmo ficheiro), por ex. «2,76 × 10⁻³ mol».

**Arrumação das contas:**
- Uma conta com frações monta-se com `linha(...)`: cada parte fica centrada na vertical, para o
  «=» ficar à altura do traço da fração.
- Nunca deixar um «=» sozinho no fim da linha. Se a conta não cabe, o resultado vai **numa linha
  própria**, a começar por «=» (por ex. nas caixas lado a lado do topo da AL 1.1).
- Caixas de contas lado a lado ficam com a mesma altura e o conteúdo **alinhado**: os resultados
  na mesma linha horizontal, ou as contas centradas na vertical.
- Uma só letra para as contas (a do texto, em semi-negrito, com algarismos de largura igual,
  `tabular-nums`). Não misturar com a letra de máquina (`font-formula`) na mesma secção.

**Porquê:** a autora prefere-a assim; é a forma que os alunos veem no manual e escrevem no
exame, por isso reconhecem a fórmula logo à primeira (menos carga mental).

Feito na AL 1.1 (dez. 2026). As outras páginas (por ex. a AL 1.3, d = m₁ / (m₂ − m₃)) ainda usam
"/" e passam para a vertical quando se lhes mexer.

---

## 9. Texto dentro das caixas: ocupa a largura toda

**Decisão (dez. 2026, pedido da autora):** o texto de introdução das caixas (por ex. nas páginas das
AL) **não tem largura máxima**: estende-se até à margem direita da caixa, como os desenhos e as
contas por baixo dele. Antes tinha `max-w-[70ch]` e parava a meio, deixando a direita vazia.

**Porquê:** com o texto todo à esquerda e um espaço vazio à direita, a caixa parecia desequilibrada
(o mesmo motivo do desenho à direita do título da AL 1.1). A regra habitual de ~70 caracteres por
linha pesa menos aqui, porque os textos são curtos (2 a 3 linhas).

---

## Fontes

- Nielsen Norman Group, *Progressive Disclosure*: https://www.nngroup.com/articles/progressive-disclosure/
- IxDF, *Progressive Disclosure*: https://ixdf.org/encyclopedia/progressive_disclosure.html
- The Decision Lab, *Progressive Disclosure*: https://thedecisionlab.com/reference-guide/design/progressive-disclosure
- Mailchimp, *Hick's Law*: https://mailchimp.com/resources/hicks-law/
- LogRocket, *Using Hick's Law*: https://blog.logrocket.com/ux-design/using-hicks-law-help-users-make-decisions
- Smashing Magazine, *Redefining Hick's Law*: https://www.smashingmagazine.com/2012/02/23/redefining-hicks-law/
- Apple, *Behind the Design: Duolingo*: https://developer.apple.com/news/?id=jhkvppla
- Duolingo, *New home screen design*: https://blog.duolingo.com/new-duolingo-home-screen-design
- Khan Academy, *Course progress at a glance*: https://support.khanacademy.org/hc/en-us/articles/48487691680653
- Apple HIG, *Sidebars*: https://developer.apple.com/design/human-interface-guidelines/sidebars.md
- Apple HIG, *Typography*: https://developer.apple.com/design/human-interface-guidelines/typography.md
- ServiceNow Horizon, *Body copy & sizes*: https://horizon.servicenow.com/foundations/typography/body-copy-and-sizes
- Toptal, *Typographic hierarchy*: https://toptal.com/designers/typography/typographic-hierarchy
- Material Design, *Top app bar*: https://material.io/components/app-bars-top
- Material Design, *Layout metrics*: https://m1.material.io/layout/metrics-keylines.html
- Victoria Government, *Main navigation*: https://www.vic.gov.au/main-navigation-digital-guide
- Hennepin County, *Headers & navigation*: https://www.hennepincounty.gov/design-system/patterns/patterns-library/headers-navigation
- Trimble Modus, *Navbar*: https://modus.trimble.com/components/in-field/navbar/styles
- Adobe Spectrum, *Side navigation*: https://spectrum.adobe.com/page/side-navigation
- Fluent UI, *Nav best practices*: https://cdn.jsdelivr.net/npm/@fluentui/react-examples@8.34.4/src/react/Nav/docs/NavBestPractices.md
- Intelligence Community Design System, *Side navigation*: https://design.sis.gov.uk/components/navigation/side-navigation
- Gestalt (Pinterest), *Side navigation*: https://deploy-preview-3511--gestalt.netlify.app/web/sidenavigation
- Indigo, *Side nav*: https://indigo.universalservice.org/components/side-nav
