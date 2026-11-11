// A parte interativa de um desafio (corre no browser do aluno):
// lê as respostas, verifica-as, mostra feedback e dicas, desbloqueia o
// passo seguinte e guarda o progresso. Um passo pode ser saltado: fica aberto
// para voltar mais tarde, e o desafio só termina quando todos estiverem resolvidos
// (ou com a resolução vista). Saltar não regista nada no perfil.
import { verificarPasso, calcularEstrelas, textoDaResposta, solucaoOrbitais, resultadoFotao, solucaoFotao, type Passo, type Resposta } from './verificar';
import { GEO, escalaFotao, formatarEnergia } from './fotao';
import { registarTentativa, registarConclusao } from './progresso';
import { formatar, lerNumero } from './texto';

type Tom = 'certo' | 'errado' | 'dica' | 'aviso' | 'resolucao';
const estilos: Record<Tom, string> = {
  certo: "border-certo/30 bg-certo-suave text-tinta before:mr-1.5 before:font-bold before:text-certo before:content-['✓']",
  errado: 'border-errado/30 bg-errado-suave text-tinta',
  dica: 'border-estrela/40 bg-estrela/10 text-tinta',
  aviso: 'border-linha bg-cartao text-tinta-suave',
  resolucao: 'border-linha-forte bg-cartao text-tinta',
};

// Diagrama de orbitais interativo: cada clique muda a caixa.
const ciclo: Record<string, string> = { '': '↑', '↑': '↑↓', '↑↓': '↑↑', '↑↑': '' };

function caixasDe(el: Element) {
  return [...el.querySelectorAll<HTMLButtonElement>('[data-caixa]')];
}

function porCaixa(caixa: HTMLButtonElement, conteudo: string) {
  caixa.dataset.conteudo = conteudo;
  caixa.textContent = conteudo;
}

function atualizarContador(el: Element) {
  const total = caixasDe(el).reduce((s, c) => s + [...(c.dataset.conteudo ?? '')].length, 0);
  const contador = el.querySelector('[data-contador]');
  if (contador) contador.textContent = String(total);
  return total;
}

function ligarOrbitais(el: Element) {
  const diagrama = el.querySelector<HTMLElement>('[data-orbitais]');
  if (!diagrama) return;
  const limpar = () => diagrama.removeAttribute('data-estado');
  for (const caixa of caixasDe(el)) {
    caixa.addEventListener('click', () => {
      porCaixa(caixa, ciclo[caixa.dataset.conteudo ?? ''] ?? '');
      atualizarContador(el);
      limpar();
    });
  }
  el.querySelector('[data-limpar]')?.addEventListener('click', () => {
    caixasDe(el).filter((c) => !c.disabled).forEach((c) => porCaixa(c, ''));
    atualizarContador(el);
    limpar();
  });
}

// Diagrama do fotão: a seta cresce com a energia escolhida; ao verificar,
// mostra o que o fotão faz ao eletrão (sobe de nível, sai do átomo ou nada).
interface ControloFotao {
  definir(energia: number): void;
  mostrar(energia: number): void;
}
const controlosFotao = new WeakMap<Element, ControloFotao>();

function ligarFotao(el: Element, passo: Passo) {
  if (passo.tipo !== 'fotao') return;
  const raiz = el.querySelector<HTMLElement>('[data-fotao]')!;
  const q = <T extends Element>(s: string) => raiz.querySelector<T>(s)!;
  const linha = q<SVGLineElement>('[data-fotao-linha]');
  const ponta = q<SVGPathElement>('[data-fotao-ponta]');
  const texto = q<SVGTextElement>('[data-fotao-texto]');
  const guia = q<SVGLineElement>('[data-fotao-guia]');
  const seta = q<SVGGElement>('[data-fotao-seta]');
  const eletrao = q<SVGGElement>('[data-fotao-eletrao]');
  const ec = q<SVGGElement>('[data-fotao-ec]');
  const ecLinha = q<SVGLineElement>('[data-fotao-ec-linha]');
  const ecTexto = q<SVGTextElement>('[data-fotao-ec-texto]');
  const controlo = q<HTMLInputElement>('[data-fotao-controlo]');
  const campo = q<HTMLInputElement>('[data-fotao-valor]');
  const resultado = q<HTMLElement>('[data-fotao-resultado]');
  const { y, emax, ei } = escalaFotao(passo);
  const yi = y(ei);
  const y0 = y(0);
  const pontaY = (e: number) => y(Math.min(ei + e, emax));
  // Energias maiores do que o desenho mostra: a seta para no topo, com um aviso.
  const foraDaEscala = (e: number) => ei + e > emax;

  const desenhar = (e: number) => {
    const yt = pontaY(e);
    const visivel = e > 0.03;
    linha.setAttribute('y2', String(visivel ? yt + 10 : yi));
    ponta.setAttribute('d', visivel ? `M ${GEO.xFotao} ${yt} l -7 13 l 14 0 Z` : '');
    texto.setAttribute('y', String(Math.max(yt - 8, GEO.topo + 12)));
    texto.textContent = e > 0 ? `fotão: ${formatarEnergia(e)}${foraDaEscala(e) ? ' (fora da escala)' : ''}` : '';
    guia.setAttribute('y1', String(yt));
    guia.setAttribute('y2', String(yt));
    guia.setAttribute('opacity', e > 0 ? '1' : '0');
    // Uma energia nova apaga o resultado anterior.
    eletrao.style.transform = '';
    seta.style.opacity = '';
    ec.setAttribute('opacity', '0');
    resultado.textContent = '';
    raiz.removeAttribute('data-estado');
  };

  const mostrar = (e: number) => {
    const r = resultadoFotao(passo, e);
    seta.style.opacity = '0.3';
    if (r.tipo === 'absorvido') {
      const yn = y(passo.niveis.find((nv) => nv.n === r.para)!.energia);
      eletrao.style.transform = `translateY(${yn - yi}px)`;
      resultado.textContent = `O fotão foi absorvido: o eletrão passou para o nível n = ${r.para}.`;
    } else if (r.tipo === 'ionizado') {
      eletrao.style.transform = `translate(40px, ${y0 - 34 - yi}px)`;
      if (r.ec > 0.001) {
        const yt = pontaY(e);
        ecLinha.setAttribute('y2', String(yt));
        ecTexto.setAttribute('y', String((y0 + yt) / 2 + 4));
        ecTexto.textContent = `Ec = ${formatarEnergia(r.ec)}`;
        ec.setAttribute('opacity', '1');
        resultado.textContent = `O eletrão foi removido: o átomo ficou ionizado. O excesso de energia fica como energia cinética do eletrão: Ec = ${formatarEnergia(r.ec)} ${passo.unidade}.`;
      } else {
        resultado.textContent = 'O eletrão foi removido com energia cinética nula: é a energia mínima para o remover deste nível.';
      }
    } else {
      resultado.textContent = 'O fotão não foi absorvido: a energia não corresponde a nenhuma transição entre níveis e não chega para remover o eletrão. O eletrão fica onde estava.';
    }
  };

  controlo.addEventListener('input', () => {
    campo.value = formatarEnergia(Number(controlo.value));
    desenhar(Number(controlo.value));
  });
  campo.addEventListener('input', () => {
    const v = lerNumero(campo.value);
    if (v !== null && v >= 0) {
      controlo.value = String(v);
      desenhar(v);
    }
  });
  controlosFotao.set(el, {
    definir: (e) => {
      controlo.value = String(e);
      campo.value = formatarEnergia(e);
      desenhar(e);
    },
    mostrar,
  });
}

// Preenche a resposta certa (quando o aluno pede para ver a resolução).
function preencher(el: Element, passo: Passo) {
  if (passo.tipo === 'fotao') {
    const c = controlosFotao.get(el)!;
    const e = solucaoFotao(passo);
    c.definir(e);
    c.mostrar(e);
    el.querySelector('[data-fotao]')?.setAttribute('data-estado', 'certo');
  } else if (passo.tipo === 'orbitais') {
    const solucao = solucaoOrbitais(passo);
    const contadorPorNivel: Record<string, number> = {};
    for (const caixa of caixasDe(el)) {
      const nivel = caixa.dataset.nivel!;
      const k = (contadorPorNivel[nivel] = (contadorPorNivel[nivel] ?? -1) + 1);
      porCaixa(caixa, solucao[Number(nivel)][k]);
    }
    atualizarContador(el);
    el.querySelector('[data-orbitais]')?.setAttribute('data-estado', 'certo');
  } else if (passo.tipo === 'escolha') {
    el.querySelectorAll('label[data-estado]').forEach((l) => l.removeAttribute('data-estado'));
    el.querySelector<HTMLInputElement>(`input[value="${passo.resposta}"]`)!.checked = true;
  } else if (passo.tipo === 'numero') {
    const campo = el.querySelector<HTMLInputElement>('[data-numero]')!;
    campo.value = String(passo.resposta.valor).replace('.', ',');
    campo.setAttribute('data-estado', 'certo');
  } else {
    for (const it of passo.itens) {
      el.querySelector<HTMLInputElement>(`[data-escolha="${it.id}"][value="${passo.resposta[it.id]}"]`)!.checked = true;
      el.querySelector(`[data-item="${it.id}"]`)?.setAttribute('data-estado', 'certo');
    }
  }
}

function mostrar(caixa: Element, tom: Tom, texto: string) {
  const p = document.createElement('p');
  p.className = `rounded-2xl border px-4 py-3 ${estilos[tom]}`;
  p.innerHTML = formatar(texto);
  caixa.append(p);
}

function lerResposta(el: Element, passo: Passo): { resposta: Resposta } | { aviso: string } {
  if (passo.tipo === 'escolha') {
    const marcado = el.querySelector<HTMLInputElement>('input[type=radio]:checked');
    return marcado ? { resposta: marcado.value } : { aviso: 'Escolhe uma opção antes de verificar.' };
  }
  if (passo.tipo === 'numero') {
    const valor = lerNumero(el.querySelector<HTMLInputElement>('[data-numero]')!.value);
    return valor === null ? { aviso: 'Escreve só o número (por exemplo, 16,7).' } : { resposta: valor };
  }
  if (passo.tipo === 'fotao') {
    const valor = lerNumero(el.querySelector<HTMLInputElement>('[data-fotao-valor]')!.value);
    return valor === null ? { aviso: 'Escolhe a energia do fotão: arrasta o controlo ou escreve o valor.' } : { resposta: valor };
  }
  if (passo.tipo === 'orbitais') {
    const livres = caixasDe(el).filter((c) => !c.disabled);
    if (livres.every((c) => !c.dataset.conteudo)) return { aviso: 'Clica nas caixas para colocar os eletrões antes de verificar.' };
    const estado: string[][] = passo.niveis.map(() => []);
    for (const c of caixasDe(el)) estado[Number(c.dataset.nivel)].push(c.dataset.conteudo ?? '');
    return { resposta: estado };
  }
  const resposta: Record<string, string> = {};
  for (const it of passo.itens) {
    const marcado = el.querySelector<HTMLInputElement>(`[data-escolha="${it.id}"]:checked`);
    if (!marcado) return { aviso: 'Escolhe uma opção para cada item antes de verificar.' };
    resposta[it.id] = marcado.value;
  }
  return { resposta };
}

// Marca visualmente o que está certo ou errado (e limpa quando o aluno muda a resposta).
function marcar(el: Element, passo: Passo, resposta: Resposta, porItem?: Record<string, boolean>, correto?: boolean) {
  if (passo.tipo === 'associar' && porItem) {
    for (const [id, ok] of Object.entries(porItem)) {
      el.querySelector(`[data-item="${id}"]`)?.setAttribute('data-estado', ok ? 'certo' : 'errado');
    }
  } else if (passo.tipo === 'numero') {
    el.querySelector('[data-numero]')?.setAttribute('data-estado', correto ? 'certo' : 'errado');
  } else if (passo.tipo === 'orbitais') {
    el.querySelector('[data-orbitais]')?.setAttribute('data-estado', correto ? 'certo' : 'errado');
  } else if (passo.tipo === 'fotao') {
    el.querySelector('[data-fotao]')?.setAttribute('data-estado', correto ? 'certo' : 'errado');
    controlosFotao.get(el)?.mostrar(resposta as number);
  } else if (passo.tipo === 'escolha' && !correto) {
    el.querySelector(`input[value="${resposta}"]`)?.closest('label')?.setAttribute('data-estado', 'errado');
  }
}

function ligarLimpeza(el: Element) {
  el.addEventListener('input', (ev) => {
    const alvo = ev.target as HTMLElement;
    alvo.removeAttribute('data-estado');
    alvo.closest('[data-item]')?.removeAttribute('data-estado');
    el.querySelectorAll('label[data-estado]').forEach((l) => l.removeAttribute('data-estado'));
  });
}

const semAnimacao = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function iniciarDesafio() {
  const raiz = document.querySelector('[data-desafio]');
  const json = document.getElementById('dados-desafio')?.textContent;
  if (!raiz || !json) return;
  const { id, passos } = JSON.parse(json) as { id: string; passos: Passo[] };

  const seccoes = [...raiz.querySelectorAll('[data-passo]')];
  // Explicação das estrelas: no telemóvel não há "passar o rato", por isso abre e fecha ao tocar.
  const ajudaEstrelas = raiz.querySelector<HTMLElement>('[data-ajuda-estrelas]');
  ajudaEstrelas?.querySelector('button')?.addEventListener('click', () => ajudaEstrelas.toggleAttribute('data-aberto'));
  document.addEventListener('click', (ev) => {
    if (ajudaEstrelas && !ajudaEstrelas.contains(ev.target as Node)) ajudaEstrelas.removeAttribute('data-aberto');
  });
  const estrelasEl = [...raiz.querySelectorAll('[data-estrelas] svg')];
  let dicasTotal = 0;
  let resolucoesVistas = 0;
  const concluidos = new Set<number>();

  // O passo por fazer a seguir a i (ou, se não houver, o primeiro por fazer antes de i).
  const proximoPorFazer = (i: number) => {
    const porFazer = seccoes.map((_, j) => j).filter((j) => j !== i && !concluidos.has(j));
    return porFazer.find((j) => j > i) ?? porFazer[0];
  };
  const rolarPara = (s: Element, espera = 0) =>
    setTimeout(() => s.scrollIntoView({ behavior: semAnimacao() ? 'auto' : 'smooth', block: 'start' }), espera);
  const desbloquear = (j: number) => {
    seccoes[j].removeAttribute('data-bloqueado');
    seccoes[j].removeAttribute('aria-disabled');
  };
  const irPara = (j: number, espera: number) => {
    desbloquear(j);
    rolarPara(seccoes[j], espera);
  };
  // "Saltar" só aparece se houver outro passo por fazer para onde ir.
  const atualizarSaltar = () => {
    seccoes.forEach((s, j) => {
      const b = s.querySelector<HTMLButtonElement>('[data-saltar]');
      if (b && !concluidos.has(j)) b.disabled = proximoPorFazer(j) === undefined;
    });
  };

  const atualizarEstrelas = () => {
    const n = calcularEstrelas(dicasTotal, resolucoesVistas);
    estrelasEl.forEach((s, i) => s.toggleAttribute('data-apagada', i >= n));
  };

  seccoes.forEach((el, i) => {
    const passo = passos[i];
    const caixa = el.querySelector('[data-feedback]')!;
    const botaoVerificar = el.querySelector<HTMLButtonElement>('[data-verificar]')!;
    const botaoDica = el.querySelector<HTMLButtonElement>('[data-dica]');
    const botaoResolver = el.querySelector<HTMLButtonElement>('[data-resolver]');
    let dicasVistas = 0;

    ligarLimpeza(el);
    ligarOrbitais(el);
    ligarFotao(el, passo);

    botaoVerificar.addEventListener('click', () => {
      caixa.querySelectorAll('[data-resultado]').forEach((p) => p.remove());
      const lido = lerResposta(el, passo);
      const antes = caixa.childElementCount;

      if ('aviso' in lido) {
        mostrar(caixa, 'aviso', lido.aviso);
      } else {
        const r = verificarPasso(passo, lido.resposta);
        marcar(el, passo, lido.resposta, r.porItem, r.correto);
        registarTentativa({
          desafio: id,
          passo: i,
          competencia: passo.competencia,
          correto: r.correto,
          dicas: dicasVistas,
          conceitos_errados: r.conceitos,
        });

        if (r.correto) {
          mostrar(caixa, 'certo', passo.sucesso ?? 'Certo!');
          concluirPasso(i);
        } else {
          if (r.total) mostrar(caixa, 'errado', `${r.certos} de ${r.total} certas.`);
          else if (r.mensagens.length === 0) mostrar(caixa, 'errado', 'Ainda não. Revê o teu raciocínio ou pede uma dica.');
          r.mensagens.forEach((m) => mostrar(caixa, 'errado', m));
        }
      }
      // As mensagens desta verificação são substituídas na próxima; as dicas ficam.
      [...caixa.children].slice(antes).forEach((p) => p.setAttribute('data-resultado', ''));
    });

    botaoDica?.addEventListener('click', () => {
      if (dicasVistas >= passo.dicas.length) return;
      mostrar(caixa, 'dica', `**Dica ${dicasVistas + 1}:** ${passo.dicas[dicasVistas]}`);
      dicasVistas++;
      dicasTotal++;
      atualizarEstrelas();
      if (dicasVistas >= passo.dicas.length) {
        botaoDica.disabled = true;
        botaoDica.textContent = 'Sem mais dicas';
      }
    });

    el.querySelector('[data-saltar]')?.addEventListener('click', () => {
      el.setAttribute('data-saltado', '');
      const j = proximoPorFazer(i);
      if (j !== undefined) irPara(j, 100);
    });

    botaoResolver?.addEventListener('click', () => {
      caixa.querySelectorAll('[data-resultado]').forEach((p) => p.remove());
      preencher(el, passo);
      mostrar(caixa, 'resolucao', `**Resposta:** ${textoDaResposta(passo)}`);
      if (passo.resolucao) mostrar(caixa, 'resolucao', `**Resolução:** ${passo.resolucao}`);
      registarTentativa({
        desafio: id,
        passo: i,
        competencia: passo.competencia,
        correto: false,
        dicas: dicasVistas,
        conceitos_errados: [],
        resolucao_vista: true,
      });
      resolucoesVistas++;
      atualizarEstrelas();
      concluirPasso(i);
    });
  });

  atualizarSaltar();

  function concluirPasso(i: number) {
    const el = seccoes[i];
    el.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>('input, select, button').forEach((c) => (c.disabled = true));
    el.removeAttribute('data-saltado');
    concluidos.add(i);

    // Não avança sozinho: desbloqueia o próximo passo por fazer (pode ser um que
    // o aluno saltou antes) e mostra um botão para o aluno avançar quando quiser.
    const continuar = el.querySelector<HTMLButtonElement>('[data-continuar]')!;
    continuar.disabled = false;
    continuar.hidden = false;
    const j = proximoPorFazer(i);
    if (j !== undefined) {
      desbloquear(j);
      atualizarSaltar();
      continuar.textContent = j > i ? 'Passo seguinte ↓' : `Voltar ao passo ${j + 1} ↑`;
      continuar.onclick = () => rolarPara(seccoes[j]);
      return;
    }

    const estrelas = calcularEstrelas(dicasTotal, resolucoesVistas);
    registarConclusao(id, estrelas);
    const revelacao = raiz!.querySelector<HTMLElement>('[data-revelacao]')!;
    const final = revelacao.querySelector('[data-estrelas-final]')!;
    final.textContent = String(estrelas);
    if (estrelas === 0) {
      final.closest('p')!.textContent = 'Concluído com ajuda. Repete para ganhar estrelas!';
    }
    continuar.textContent = 'Ver resultado ↓';
    continuar.onclick = () => {
      revelacao.hidden = false;
      rolarPara(revelacao);
    };
  }
}
