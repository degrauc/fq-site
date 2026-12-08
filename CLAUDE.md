# deGRAU °C

Gamified practice for **Física e Química A** (Portuguese secondary school, 10.º and 11.º ano).
Students solve short real-world challenges ("desafios") step by step; the site tracks their
strengths and weaknesses per skill ("competência") and recommends the next challenge.

The user is not a full-time programmer: explain what you do and why, in plain language.
The user may write in English or Portuguese; reply in the language they use. All site text is **European Portuguese (pt-PT)**.

Product vision, the reasons behind decisions, open questions and the product decision log
live in `docs/visao-produto.md`. Read it before product-level changes, and follow its decision log.

Design and page-organisation decisions (and why: research sources, rejected alternatives) live in
`docs/decisoes-design.md`. Read it before changing how a page looks or is organised; when a
decision changes, update it there. Core rule: **reduce the student's mental burden** (least
information per screen, one choice at a time, no non-essential subtext; big and appealing but sparse).

## Audience and goals
- Users: students aged 15–17. Payers: parents.
- MVP goals: do students enjoy it and come back, and is there intention to pay?
- The innovation is **personalisation**: exercises chosen from each student's strengths and weaknesses.

## Decisions made
- **Website, not an app.** Opens in the browser, nothing to install.
- **Desktop-first.** Base Tailwind classes target desktop; use `max-md:` variants to adapt for small screens. Must still work on phones.
- **No detective/Murdle theme.** No case files, stamps, typewriter fonts, "caso", "pistas" or "detetive". The unit is a "desafio" made of "passos" (steps).
- **Game mechanics:** steps that unlock (a step can be skipped and stays open to come back to; the challenge ends when every step is solved or its resolution seen), instant feedback per step, hints that cost stars (⭐⭐⭐), final explanation.
- **No "desafio da semana".** Students look for exercises when they are studying and want them right away, so every challenge is always available from the top menu ("Desafios"). Don't build weekly-drop features.
- **Daily challenge + usage ranking (decided 2026-11-12/13, not built yet).** One "desafio diário" per day **per year (10.º/11.º) and subject**, always a new challenge, as an extra: it never locks or hides other challenges. Only students with an account can play it. Concluding it (stars don't matter; resolution seen counts) gives 1 point (day changes at midnight Lisbon time); the ranking is the all-time total, one general ranking, **no groups for now**. Accounts are optional, email + password, name chosen by the student (profanity filter + "Denunciar nome"). Database rules: store facts not scores, never change identities, the site uses named functions as the contract. See the decision log in `docs/visao-produto.md`.
- **Tutoring (decided 2026-11-13, build AFTER daily + ranking).** Tutor accounts approved only by the team; student links with a code from the tutor (no accept prompt, but an informational line on the profile); tutor sees all learning data (not email/password), assigns library challenges with optional deadline; either side proposes sessions (date, time, video link), the other accepts/declines; no chat, no payments in the site. Needs student progress synced to the database.
- **Profile (MVP = option A):** stored in the student's browser (localStorage), no accounts, no database, no personal data on servers. Store progress in a fixed, stable format so it can later move to a database.
- **Phase B (near future):** real accounts + database (likely Supabase, EU region) and live AI personalisation. Do not build this yet, but don't make choices that block it.
- **AI now:** only for drafting challenges at authoring time. Every challenge has `revisto: false` until a person who knows the subject reviews it; only `revisto: true` challenges are published.
- **Recommendations in the MVP use simple, explainable rules**, not AI.
- **Planned services:** Brevo (email, double opt-in), Umami Cloud (cookieless analytics). Not set up yet. The purpose of the email signup is open now that the weekly challenge is gone.
- **Privacy:** users are minors. No tracking cookies, minimal data, privacy page required.

## Stack
Astro + Tailwind CSS v4, deploy on Vercel. Colours and fonts are tokens in
`src/styles/global.css` (`@theme`); use the token classes (e.g. `bg-pista`, `font-titulo`),
not hard-coded colours, so a restyle there updates every component.

Start the dev server with `npx astro dev --background` (see AGENTS.md).

## Parallel sessions: who edits what
Two Claude Code sessions may run at the same time. Stay within your area; ask before touching the other.

- **Aesthetics session:** `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Hero.astro`, `src/pages/index.astro`, `public/`.
- **Logic & content session:** `src/content/`, `src/data/`, `src/lib/`, and new components/pages for the game and profile (e.g. `Desafio`, `MapaCompetencias`, `perfil.astro`, `desafios/[id].astro`).

Commit work with git in small steps so changes can be undone.

## Structure
```
src/content/desafios/       challenges, one .md per challenge (step types: escolha, numero, associar)
src/content.config.ts       schema every challenge must follow (validated at build)
src/data/competencias.json  skill map (AE March 2026); ids must never change
src/lib/verificar.ts        checks answers + matches common mistakes ("erros")
src/lib/jogo.ts             browser interaction of a challenge
src/lib/progresso.ts        saves attempts in the browser (versioned format)
src/components/desafio/     Desafio, Dados, Visual → desenhos SVG: Orbital, Espectro, DiagramaOrbitais,
                            Grafico, BarrasEnergia, Molecula, DiagramaForcas, Onda, EscalaPh
                            (a step visual must help think, never give the answer away)
src/pages/desafios/         list + one page per challenge
src/lib/mestria.ts          0–100% score per skill (explainable rules, shown on the profile page)
src/lib/recomendacao.ts     picks next challenges, always with a reason
src/data/conceitos.json     readable names for common mistakes ("conceito_errado")
src/pages/perfil.astro      "O meu perfil"
supabase/migrations/        database (Supabase, EU): one .sql per change, run in order in the SQL Editor;
                            never edit a migration already run, add a new one
src/lib/pastas.ts           "As minhas pastas": folders with saved challenges + notes, in localStorage (versioned)
src/pages/pastas.astro      /pastas (folder grid; one folder at /pastas?p=<id>); colours --color-pasta-* in global.css
                            "Guardar" button on each challenge: components/desafio/GuardarDesafio.astro
src/content/laboratorio/     one page per lab activity (AL); linked to challenges by its laboratorial competência
src/pages/laboratorio/       /laboratorio/<id>; a challenge with a step in that competência shows a link to it at the top
src/components/laboratorio/ visual AL pages (GotaAgua, TesteChama, DensidadeRelativa) + drawings: Equipamento, CenaProcedimento,
                            PicnometroDesenho, BalancaDesenho, CenaPicnometria, BuretaDesenho, CenaGota, AlvosErros (shared),
                            MontagemGota (AL 1.1 material on a bench + "Clica para montar" animated assembly);
                            moving SVG parts: animate the SVG `transform`/`opacity` ATTRIBUTES (requestAnimationFrame),
                            not CSS transforms: Safari with page zoom misplaces CSS transforms inside SVG material colours in cores-materiais.ts
                            (map of AL id → page in src/pages/laboratorio/[id].astro)
src/lib/gotaAgua.ts         AL 1.1 «Exemplo resolvido» calculations: the student types their own measurements (or
                            "Valores aleatórios"); same code renders on the server and updates in the browser
```

### Theory (FQ and Matemática A)
```
src/content/teoria/         theory pages (.md, one per subject); "interativo" picks the visual page component
                            (map in components/teoria/PaginaTeoria.astro); the .md text = collapsed "Resumo em texto"
src/lib/teoria.ts           getTeorias(disciplina?), urlTeoria, teoriasDe (linked to challenges by competência);
                            a page's disciplina = that of its first competência
src/components/teoria/      shared: PaginaTeoria, ListaTeorias, Separadores (Desafios | Teoria, Math only), SecaoTeoria
                            (number, title, one key idea, a drawing; little reading). Colour = the chapter's
                            componente (.cor-fisica / .cor-quimica / .cor-matematica)
src/components/teoria/ligacao/  "Ligação química" (10.º Química, 7 sections): CurvaEnergia (drag H–H distance),
                            TiposLigacao (with "Testa-te"), ForcasIntermoleculares (3 force types + "which forces?"
                            explorer), ForcasPropriedades (intra vs inter, boiling-point graphs, miscibility),
                            TeoriaLigacaoQuimica = the page
src/pages/desafios/teoria/  FQ theory pages /desafios/teoria/<id>; the old list /desafios/teoria (and /laboratorio)
                            redirects to /desafios: in FQ theory and AL are reached through the chapter
```

### Matemática A (started 2026-11-13: 10.º–12.º, first chapter Trigonometria 11.º)
```
src/data/competencias-matematica.json  Math skill map (same shape as competencias.json, componente "matematica");
                            PROVISIONAL until checked against the official AE; ids must never change once published
src/lib/competencias.ts     merges both maps; each competência has a disciplina ('fq' | 'matematica'); nomeComponente
src/lib/desafios.ts         getDesafios(disciplina?) and disciplinaDe(d) (from the first step's competência;
                            a challenge never mixes FQ and Math, the schema checks it)
src/components/desafio/PainelDesafios.astro  subject page: side menu (year × Física/Química; Math: year) + chapter list;
                            shared by /desafios (FQ) and /matematica; Math challenges still live in src/content/desafios/
                            and open at /desafios/<id>
src/lib/capitulos.ts        a chapter (subtema) = its theory + lab activities + challenges (linked by competência)
src/components/desafio/PaginaCapitulo.astro  chapter page: Teoria, Laboratório, Exercícios; routes
                            /desafios/capitulo/<id> and /matematica/capitulo/<id>. "‹ back" on theory, AL and
                            challenge pages goes to the chapter
src/pages/matematica/       /matematica (challenges), /matematica/teoria (list), /matematica/teoria/<id>
src/components/matematica/  TeoriaCirculoTrigonometrico = the trig theory page; pieces:
                            CirculoTrigonometrico, RodaAngulos, QuadrantesSinais (with "Testa-te"), MiniCirculo.
                            Colours always mean the same: sen = fisica (blue), cos = quimica-tinta (green),
                            tg = matematica-tinta
src/lib/trigonometria.ts    trig helpers: exact values, radians as multiples of π, quadrant, turns
src/components/matematica/reducao/  "Redução ao 1.º quadrante" page pieces: EspelhosCirculo (drag P, pick −α, π ± α,
                            π/2 ± α, 3π/2 ± α, α + 2kπ → P', mirror/rotation, formulas), RegraReducao (rule + Testa-te),
                            ValorExatoPassos, TermosReduzir (flip cards), PassosRevelar, RetanguloInscrito;
                            TeoriaReducaoPrimeiroQuadrante = the page. Logic in src/lib/reducao.ts
src/components/matematica/funcoes/  "Funções trigonométricas" page pieces (TeoriaFuncoesTrigonometricas = the page):
                            Periodicas (ECG, find P₀), SenoGrafico (circle + graph, property toggles), SenoCx (also
                            tangent with `tangente`), Transformacoes (generic f, 6 transformations), Familia
                            (a + b·sen/cos(c(x − d)); `missao` = copy a target graph), CossenoSeno, Mare (modelling);
                            shared Eixos (axes; `recorte` clips curves), Missao + missao.ts
src/lib/graficos.ts         SVG graph helpers: Janela, gx/gy, curva, piFrac, num, marcasPi, horasMinutos
src/lib/funcoesTrig.ts      texts and models for that page (textoFamilia, efeitoA..D, ecg, mare, acimaDe)
src/components/matematica/retas/  "Declive e inclinação de uma reta" page pieces (TeoriaDecliveInclinacao = the page;
                            chapter 11.º Geometria analítica, competências m11-geo-*, PROVISIONAL): RetasPlano (drag A, B, C),
                            InclinacaoReta, DecliveInclinacao (tan⁻¹ + 180°), Perpendiculares, AnguloRetas,
                            TangenteCircunferencia (T snaps to grid points on the circle); desenho.ts = drag + line helpers
src/lib/retas.ts            exact fractions and line texts (textoReduzida, coef), inclinacao(m), anguloRetas, arco
src/components/teoria/PerguntaRapida.astro  "Prevê": a question before the explanation (shown after any answer)
src/components/CaixaInfo.astro  extra info in a centred <dialog> (not essential to the page), opened by any
                            button with data-abrir-info="<id>" (e.g. AL 1.1 step 3 "Como ler bem a escala?")
```
Challenges with `revisto: false` only appear in `npm run dev`, never in the published build.
Colour tokens for feedback (`certo`, `errado`) and per-subject colours (`.cor-fisica`,
`.cor-quimica`) live in `global.css`. Use them, not Tailwind's default palette.
Subject markers (small colour swatches next to "Física e Química A", "Matemática A") are rounded
squares like the cubes in the logo (`size-2.5 rounded-[2.5px]`, side by side with `gap-px`), never dots.

The aesthetics session also restyles game/challenge components (`Desafio.astro`,
`CartaoDesafio.astro`, `desafios/index.astro`). Both sessions may touch these: keep logic
changes in `src/lib/` and markup/class changes in components, and commit small.
