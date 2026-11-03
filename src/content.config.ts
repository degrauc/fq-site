// Regras que cada ficheiro de desafio (src/content/desafios/*.md) tem de cumprir.
// Se um desafio não as cumprir, o site não compila e o erro diz o que está mal.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idsCompetencias } from './lib/competencias';
import conceitos from './data/conceitos.json';

const competencia = z
  .string()
  .refine((id) => idsCompetencias.includes(id), {
    message: 'Esta competência não existe em src/data/competencias.json',
  });

// Desenhos que um passo ou item pode mostrar (ver src/components/desafio/Visual.astro).
const visual = z.discriminatedUnion('tipo', [
  z.object({ tipo: z.literal('orbital'), orbital: z.enum(['1s', '2s', '2px', '2py', '2pz']) }),
  z.object({
    tipo: z.literal('espectro-fotoeletronico'),
    picos: z.array(z.object({ energia: z.number(), eletroes: z.number(), rotulo: z.string() })),
    descricao: z.string(),
  }),
  z.object({ tipo: z.literal('imagem'), src: z.string(), alt: z.string() }),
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
    tipo: z.literal('associar'),
    rotulo_escolha: z.string().default('Resposta'),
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
      ano: z.union([z.literal(10), z.literal(11)]),
      dificuldade: z.number().int().min(1).max(3),
      minutos: z.number().int().positive(),
      enunciado: z.string().optional(),
      dados: dados.optional(),
      passos: z.array(passo).min(1).max(6),
      revelacao: z.object({ titulo: z.string(), visual: visual.optional() }).optional(),
      autoria: z.enum(['pessoa', 'ia']),
      revisto: z.boolean(),
    })
    .superRefine((d, ctx) => {
      // Verificações que ligam campos entre si.
      d.passos.forEach((p, i) => {
        const onde = ['passos', i];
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

export const collections = { desafios };
