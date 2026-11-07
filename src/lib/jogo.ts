// A parte interativa de um desafio (corre no browser do aluno):
// lê as respostas, verifica-as, mostra feedback e dicas, desbloqueia o
// passo seguinte e guarda o progresso.
import { verificarPasso, calcularEstrelas, textoDaResposta, solucaoOrbitais, type Passo, type Resposta } from './verificar';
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

// Preenche a resposta certa (quando o aluno pede para ver a resolução).
function preencher(el: Element, passo: Passo) {
  if (passo.tipo === 'orbitais') {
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
      el.querySelector<HTMLSelectElement>(`[data-escolha="${it.id}"]`)!.value = passo.resposta[it.id];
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
  if (passo.tipo === 'orbitais') {
    const livres = caixasDe(el).filter((c) => !c.disabled);
    if (livres.every((c) => !c.dataset.conteudo)) return { aviso: 'Clica nas caixas para colocar os eletrões antes de verificar.' };
    const estado: string[][] = passo.niveis.map(() => []);
    for (const c of caixasDe(el)) estado[Number(c.dataset.nivel)].push(c.dataset.conteudo ?? '');
    return { resposta: estado };
  }
  const resposta: Record<string, string> = {};
  for (const s of el.querySelectorAll<HTMLSelectElement>('[data-escolha]')) {
    if (!s.value) return { aviso: 'Escolhe uma opção para cada item antes de verificar.' };
    resposta[s.dataset.escolha!] = s.value;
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
  const progresso = raiz.querySelector('[data-progresso]')!;
  const estrelasEl = [...raiz.querySelectorAll('[data-estrelas] svg')];
  let dicasTotal = 0;
  let resolucoesVistas = 0;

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
          // Depois de tentar, o aluno pode sempre ver a resolução e seguir em frente.
          if (botaoResolver) botaoResolver.hidden = false;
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

  function concluirPasso(i: number) {
    const el = seccoes[i];
    el.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>('input, select, button').forEach((c) => (c.disabled = true));

    const seguinte = seccoes[i + 1] as HTMLElement | undefined;
    if (seguinte) {
      seguinte.removeAttribute('data-bloqueado');
      seguinte.removeAttribute('aria-disabled');
      progresso.textContent = `Passo ${i + 2} de ${seccoes.length}`;
      setTimeout(() => seguinte.scrollIntoView({ behavior: semAnimacao() ? 'auto' : 'smooth', block: 'start' }), 600);
      return;
    }

    const estrelas = calcularEstrelas(dicasTotal, resolucoesVistas);
    registarConclusao(id, estrelas);
    progresso.textContent = 'Concluído';
    const revelacao = raiz!.querySelector<HTMLElement>('[data-revelacao]')!;
    const final = revelacao.querySelector('[data-estrelas-final]')!;
    final.textContent = String(estrelas);
    if (estrelas === 0) {
      final.closest('p')!.textContent = 'Concluído com ajuda. Repete para ganhar estrelas!';
    }
    revelacao.hidden = false;
    setTimeout(() => revelacao.scrollIntoView({ behavior: semAnimacao() ? 'auto' : 'smooth', block: 'start' }), 600);
  }
}
