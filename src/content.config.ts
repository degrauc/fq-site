// Regras que cada ficheiro de desafio (src/content/desafios/*.md) tem de cumprir.
// Se um desafio não as cumprir, o site não compila e o erro diz o que está mal.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idsCompetencias, getCompetencia } from './lib/competencias';
import conceitos from './data/conceitos.json';

const competencia = z
  .string()
  .refine((id) => idsCompetencias.includes(id), {
    message: 'Esta competência não existe em src/data/competencias.json',
  });

// Desenhos que um passo ou item pode mostrar (ver src/components/desafio/Visual.astro).
// Todos aceitam "legenda" (texto curto por baixo do desenho).
const cor = z.enum(['fisica', 'quimica', 'certo', 'estrela', 'tinta']);
const eixo = z.object({
  rotulo: z.string(),
  min: z.number(),
  max: z.number(),
  marcas: z.array(z.number()).optional(), // sem marcas = gráfico qualitativo
});
const comLegenda = { legenda: z.string().optional() };

const visual = z.discriminatedUnion('tipo', [
  z.object({ ...comLegenda, tipo: z.literal('orbital'), orbital: z.enum(['1s', '2s', '2px', '2py', '2pz']) }),
  z.object({
    ...comLegenda,
    tipo: z.literal('espectro-fotoeletronico'),
    picos: z.array(z.object({ energia: z.number(), eletroes: z.number(), rotulo: z.string() })),
    descricao: z.string(),
  }),
  z.object({ ...comLegenda, tipo: z.literal('imagem'), src: z.string(), alt: z.string() }),
  z.object({
    ...comLegenda,
    tipo: z.literal('diagrama-orbitais'),
    // Níveis do menos para o mais energético; cada caixa é "", "↑" ou "↑↓".
    atomos: z.array(z.object({
      nome: z.string(),
      niveis: z.array(z.object({ rotulo: z.string(), caixas: z.array(z.enum(['', '↑', '↓', '↑↓', '↑↑'])) })), // ↑↑ só para mostrar o erro de Pauli
    })).min(1),
  }),
  z.object({
    ...comLegenda,
    tipo: z.literal('grafico'),
    descricao: z.string(),
    eixo_x: eixo,
    eixo_y: eixo,
    series: z.array(z.object({ nome: z.string(), cor, pontos: z.array(z.tuple([z.number(), z.number()])) })).min(1),
    zonas: z.array(z.object({ de: z.number(), ate: z.number(), texto: z.string() })).optional(),
    anotacoes: z.array(z.object({
      x: z.number(),
      y: z.number(),
      texto: z.string(),
      posicao: z.enum(['acima-direita', 'abaixo-esquerda']).optional(),
    })).optional(),
  }),
  z.object({
    ...comLegenda,
    tipo: z.literal('barras-energia'),
    descricao: z.string(),
    unidade: z.string(),
    barras: z.array(z.object({ rotulo: z.string(), valor: z.number(), cor })).min(1),
  }),
  z.object({
    ...comLegenda,
    tipo: z.literal('molecula'),
    molecula: z.enum(['h2o', 'ch4', 'co2', 'nh3', 'agua-ligacoes-h']),
    cargas: z.boolean().default(false), // mostrar δ+ e δ−
  }),
  z.object({
    ...comLegenda,
    tipo: z.literal('diagrama-forcas'),
    // Sem "valor", a seta fica tracejada com "?" (para o aluno calcular).
    forcas: z.array(z.object({ nome: z.string(), sentido: z.enum(['cima', 'baixo']), valor: z.number().optional() })).min(1),
    unidade: z.string().default('N'),
    aceleracao: z.enum(['cima', 'baixo', 'nula']).optional(),
  }),
  z.object({
    ...comLegenda,
    tipo: z.literal('onda'),
    descricao: z.string(),
    segmentos: z.array(z.object({ meio: z.string(), comprimento: z.number().positive(), rotulo: z.string() })).min(1),
  }),
  z.object({
    ...comLegenda,
    tipo: z.literal('escala-ph'),
    descricao: z.string(),
    marcas: z.array(z.object({ ph: z.number().min(0).max(14), rotulo: z.string() })).min(1),
  }),
  z.object({
    ...comLegenda,
    // Teste de chama: a cor que o sal dá à chama (cores reais, em Chama.astro).
    tipo: z.literal('chama'),
    cor: z.enum(['sem-amostra', 'amarelo-alaranjado', 'violeta', 'vermelho-carmim', 'vermelho-alaranjado', 'verde-azulado', 'verde-amarelado']),
    descricao: z.string(),
  }),
  z.object({
    ...comLegenda,
    // Fogo de artifício: explosões coloridas num céu noturno (cores reais, em FogoArtificio.astro).
    tipo: z.literal('fogo-artificio'),
    descricao: z.string(),
    explosoes: z.array(z.object({
      cor: z.enum(['vermelho', 'laranja', 'amarelo', 'verde', 'azul', 'violeta']),
      rotulo: z.string().optional(),
    })).min(1).max(4),
  }),
  z.object({
    ...comLegenda,
    // Espetros de emissão de riscas, alinhados na mesma escala (nm), para comparar.
    tipo: z.literal('espetro-riscas'),
    descricao: z.string(),
    min: z.number().default(400),
    max: z.number().default(700),
    espetros: z.array(z.object({
      nome: z.string(),
      riscas: z.array(z.object({ nm: z.number(), intensidade: z.number().min(0).max(1).default(1) })),
    })).min(1),
  }),
]);

// Valores de referência mostrados como "fichas" (por ex. dados de um problema).
const dados = z.object({
  titulo: z.string(),
  valores: z.array(z.string()),
  nota: z.string().optional(),
});

// Um erro comum: quando a resposta cumpre a condição "quando",
// mostra-se a mensagem e regista-se o conceito errado no perfil.
const erro = z.object({
  quando: z.object({
    escolheu: z.union([z.string(), z.array(z.string())]).optional(), // escolha / associar
    entre: z.tuple([z.number(), z.number()]).optional(), // número
    item: z.string().optional(), // associar: este item está errado
    itens: z.array(z.string()).optional(), // associar: algum destes itens está errado
    diferentes: z.array(z.string()).optional(), // associar: estes itens não têm todos a mesma resposta
  }),
  mensagem: z.string(),
  conceito_errado: z.string().refine((id) => id in conceitos, {
    message: 'Este conceito não existe em src/data/conceitos.json (acrescenta-o lá, com um nome legível)',
  }),
});

const opcao = z.object({ id: z.string(), texto: z.string() });

const passoComum = {
  titulo: z.string(),
  enunciado: z.string().optional(),
  competencia,
  dados: dados.optional(),
  visual: visual.optional(),
  dicas: z.array(z.string()).default([]),
  erros: z.array(erro).default([]),
  sucesso: z.string().optional(), // mensagem quando acerta
  resolucao: z.string().optional(), // explicação mostrada no botão "Ver resolução"
};

const passo = z.discriminatedUnion('tipo', [
  z.object({
    ...passoComum,
    tipo: z.literal('escolha'),
    opcoes: z.array(opcao).min(2),
    resposta: z.string(),
  }),
  z.object({
    ...passoComum,
    tipo: z.literal('numero'),
    resposta: z.object({
      valor: z.number(),
      tolerancia: z.number().min(0),
      unidade: z.string().optional(),
    }),
  }),
  z.object({
    ...passoComum,
    // O aluno arruma os eletrões clicando nas caixas. A verificação é feita pelas
    // três regras (Pauli, Construção, maximização de eletrões desemparelhados),
    // por isso qualquer arrumação correta é aceite e o erro é diagnosticado sozinho.
    tipo: z.literal('orbitais'),
    elemento: z.string(), // por ex. "Carbono (C)"
    eletroes: z.number().int().positive(), // total de eletrões do átomo
    // Subníveis do MENOS para o MAIS energético (por ex. 4s antes de 3d).
    // "dado: true" = já vem preenchido (só no início, para poupar cliques).
    niveis: z.array(z.object({
      rotulo: z.string(),
      caixas: z.number().int().min(1).max(7),
      dado: z.boolean().default(false),
    })).min(1),
  }),
  z.object({
    ...passoComum,
    // O aluno escolhe a energia de um fotão (controlo deslizante ou valor escrito)
    // e vê, num diagrama de níveis, o que esse fotão faz ao eletrão: é absorvido
    // (transição), não é absorvido, ou remove o eletrão (com energia cinética).
    // Está certo quando o resultado corresponde ao "objetivo".
    tipo: z.literal('fotao'),
    // Níveis de energia (energias negativas, na "unidade"), por ex. { n: 1, energia: -2.18 }.
    niveis: z.array(z.object({ n: z.number().int().positive(), energia: z.number().negative() })).min(2),
    unidade: z.string().default('× 10⁻¹⁸ J'),
    inicial: z.number().int().positive(), // nível onde está o eletrão
    max: z.number().positive(), // energia máxima do controlo deslizante
    objetivo: z.discriminatedUnion('tipo', [
      z.object({ tipo: z.literal('excitar'), para: z.number().int().positive() }),
      // minimo: o eletrão tem de sair com energia cinética (quase) nula
      z.object({ tipo: z.literal('ionizar'), minimo: z.boolean().default(false), tolerancia: z.number().min(0).default(0.01) }),
    ]),
  }),
  z.object({
    ...passoComum,
    tipo: z.literal('associar'),
    rotulo_escolha: z.string().default('Resposta'),
    // cartoes: um cartão por item, com as opções em botões; tabela: uma linha por item, uma coluna por opção.
    apresentacao: z.enum(['cartoes', 'tabela']).default('cartoes'),
    itens: z.array(z.object({ id: z.string(), rotulo: z.string(), visual: visual.optional() })).min(2),
    opcoes: z.array(opcao).min(2),
    resposta: z.record(z.string(), z.string()),
  }),
]);

const desafios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/desafios' }),
  schema: z
    .object({
      titulo: z.string(),
      resumo: z.string(),
      ano: z.union([z.literal(10), z.literal(11), z.literal(12)]),
      dificuldade: z.number().int().min(1).max(3),
      minutos: z.number().int().positive(),
      enunciado: z.string().optional(),
      dados: dados.optional(),
      passos: z.array(passo).min(1).max(6),
      revelacao: z.object({ titulo: z.string(), visual: visual.optional() }).optional(),
      autoria: z.enum(['pessoa', 'ia']),
      revisto: z.boolean(),
      // Notas da equipa (por ex. "nível exame"). Nunca aparecem no site.
      notas_internas: z.string().optional(),
    })
    .superRefine((d, ctx) => {
      // Verificações que ligam campos entre si.
      d.passos.forEach((p, i) => {
        const onde = ['passos', i];
        if (p.tipo === 'fotao') {
          const ns = p.niveis.map((nv) => nv.n);
          if (!ns.includes(p.inicial)) ctx.addIssue({ code: 'custom', path: [...onde, 'inicial'], message: `Não há nível n = ${p.inicial}` });
          if (p.objetivo.tipo === 'excitar' && !ns.includes(p.objetivo.para)) {
            ctx.addIssue({ code: 'custom', path: [...onde, 'objetivo'], message: `Não há nível n = ${p.objetivo.para}` });
          }
        }
        if (p.tipo === 'orbitais') {
          const capacidade = p.niveis.reduce((s, n) => s + 2 * n.caixas, 0);
          if (capacidade < p.eletroes) {
            ctx.addIssue({ code: 'custom', path: [...onde, 'niveis'], message: `As caixas só levam ${capacidade} eletrões, mas o átomo tem ${p.eletroes}` });
          }
          const primeiroLivre = p.niveis.findIndex((n) => !n.dado);
          if (primeiroLivre >= 0 && p.niveis.slice(primeiroLivre).some((n) => n.dado)) {
            ctx.addIssue({ code: 'custom', path: [...onde, 'niveis'], message: 'Os subníveis "dado: true" têm de vir todos no início' });
          }
          const dados = p.niveis.filter((n) => n.dado).reduce((s, n) => s + 2 * n.caixas, 0);
          if (dados > p.eletroes) {
            ctx.addIssue({ code: 'custom', path: [...onde, 'niveis'], message: 'Os subníveis já preenchidos têm mais eletrões do que o átomo' });
          }
        }
        const disciplina = (id: string) => getCompetencia(id)?.disciplina;
        if (i > 0 && disciplina(p.competencia) !== disciplina(d.passos[0].competencia)) {
          ctx.addIssue({ code: 'custom', path: [...onde, 'competencia'], message: 'Um desafio não pode misturar competências de FQ e de Matemática A' });
        }
        if (p.tipo === 'escolha' && !p.opcoes.some((o) => o.id === p.resposta)) {
          ctx.addIssue({ code: 'custom', path: [...onde, 'resposta'], message: `"${p.resposta}" não é uma das opções` });
        }
        if (p.tipo === 'associar') {
          const itens = new Set(p.itens.map((it) => it.id));
          const opcoes = new Set(p.opcoes.map((o) => o.id));
          for (const it of itens) {
            if (!(it in p.resposta)) ctx.addIssue({ code: 'custom', path: [...onde, 'resposta'], message: `Falta a resposta do item "${it}"` });
          }
          for (const [it, op] of Object.entries(p.resposta)) {
            if (!itens.has(it)) ctx.addIssue({ code: 'custom', path: [...onde, 'resposta'], message: `"${it}" não é um item` });
            if (!opcoes.has(op)) ctx.addIssue({ code: 'custom', path: [...onde, 'resposta'], message: `"${op}" não é uma opção` });
          }
          p.erros.forEach((e, j) => {
            const referidos = [e.quando.item, ...(e.quando.itens ?? []), ...(e.quando.diferentes ?? [])].filter(Boolean);
            for (const it of referidos) {
              if (!itens.has(it!)) ctx.addIssue({ code: 'custom', path: [...onde, 'erros', j], message: `"${it}" não é um item` });
            }
          });
        }
      });
    }),
});

// Atividades laboratoriais (AL): uma página de explicação por AL, em src/content/laboratorio/.
// Liga-se aos desafios pela competência (laboratorial) de src/data/competencias.json:
// um desafio com algum passo nessa competência mostra no topo uma ligação para esta página.
const laboratorio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/laboratorio' }),
  schema: z.object({
    codigo: z.string(), // por ex. "AL 1.2"
    titulo: z.string(),
    resumo: z.string(),
    ano: z.union([z.literal(10), z.literal(11)]),
    competencia,
    objetivo: z.string(),
    // Chamas a mostrar lado a lado (só para ALs com teste de chama).
    chamas: z.array(z.object({
      elemento: z.string(),
      cor: z.enum(['sem-amostra', 'amarelo-alaranjado', 'violeta', 'vermelho-carmim', 'vermelho-alaranjado', 'verde-azulado', 'verde-amarelado']),
      nome_cor: z.string(),
    })).optional(),
    autoria: z.enum(['pessoa', 'ia']),
    revisto: z.boolean(),
    notas_internas: z.string().optional(),
  }),
});

// Teoria (FQ e Matemática A): uma página por assunto, em src/content/teoria/.
// O texto vem do .md; as partes interativas (círculo, gráficos) são componentes
// escolhidos pelo campo "interativo" (ver src/components/teoria/PaginaTeoria.astro).
// Liga-se aos desafios pelas competências: a página lista os desafios que as treinam
// e cada desafio mostra no topo uma ligação para a teoria.
const teoria = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teoria' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    ano: z.union([z.literal(10), z.literal(11), z.literal(12)]),
    competencias: z.array(competencia).min(1),
    ordem: z.number().default(0), // ordem dentro do capítulo
    interativo: z.enum(['circulo-trigonometrico', 'reducao-primeiro-quadrante', 'funcoes-trigonometricas', 'declive-inclinacao', 'ligacao-quimica']).optional(),
    autoria: z.enum(['pessoa', 'ia']),
    revisto: z.boolean(),
    notas_internas: z.string().optional(),
  }),
});

export const collections = { desafios, laboratorio, teoria };
