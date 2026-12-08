// Enquete ao vivo: parte que roda dentro do deck.
// Desenha o QR code nos slides [data-enquete-qr] e mostra as respostas, conforme
// chegam, nos slides [data-enquete-respostas]. Clicar numa resposta a esconde.
(function () {
  'use strict';

  var INTERVALO = 2000; // busca respostas novas a cada 2 s, só com o slide da enquete aberto
  var estado = {};      // por pergunta: { ultimoId, respostas: [{id, texto}], buscando, ultimaBusca, erro }
  var ocultas = lerOcultas();

  function E() { return window.Enquete; }

  function lerOcultas() {
    try { return JSON.parse(sessionStorage.getItem('enquete-ocultas') || '{}') || {}; } catch (e) { return {}; }
  }
  function gravarOcultas() {
    try { sessionStorage.setItem('enquete-ocultas', JSON.stringify(ocultas)); } catch (e) { /* sem armazenamento: vale só nesta aba */ }
  }

  function de(pergunta) {
    if (!estado[pergunta]) estado[pergunta] = { ultimoId: 0, respostas: [], buscando: false, ultimaBusca: 0, erro: '' };
    return estado[pergunta];
  }

  function chave(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.!?…,;:]+$/g, '').replace(/\s+/g, ' ').trim();
  }

  // Junta respostas iguais (sem diferenciar maiúsculas, acentos e pontuação final).
  function agrupar(pergunta) {
    var mapa = {}, lista = [];
    de(pergunta).respostas.forEach(function (r) {
      var k = chave(r.texto);
      if (!k || ocultas[pergunta + '|' + k]) return;
      if (!mapa[k]) { mapa[k] = { k: k, texto: r.texto, n: 0 }; lista.push(mapa[k]); }
      mapa[k].n += 1;
    });
    return lista;
  }

  function desenharQr(secao) {
    var caixa = secao.querySelector('[data-enquete-qr]');
    if (!caixa || caixa.getAttribute('data-pronto') === '1' || !window.qrcode || !E()) return;
    var pergunta = secao.getAttribute('data-enquete');
    var url = E().urlResposta(pergunta);
    var qr = window.qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    caixa.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
    var svg = caixa.querySelector('svg');
    if (svg) {
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'QR code para responder a enquete');
      svg.style.width = '100%';
      svg.style.height = '100%';
      svg.style.display = 'block';
    }
    caixa.setAttribute('data-pronto', '1');
    var linha = secao.querySelector('[data-enquete-url]');
    if (linha) {
      var u = new URL(url);
      linha.textContent = u.host + u.pathname;
    }
  }

  function plural(n) { return n === 1 ? '1 resposta' : n + ' respostas'; }

  function atualizarContador(secao, pergunta) {
    var el = secao.querySelector('[data-enquete-contador]');
    if (!el) return;
    var s = de(pergunta), txt;
    if (!E().configurada()) txt = 'enquete ainda não configurada (veja o LEIA-ME)';
    else if (s.erro && !s.respostas.length) txt = 'sem conexão com a enquete';
    else txt = plural(s.respostas.length);
    if (el.textContent !== txt) el.textContent = txt;
  }

  function tamanho(total, n, max) {
    var basePx = total <= 8 ? 64 : total <= 16 ? 52 : total <= 28 ? 42 : total <= 45 ? 34 : 28;
    var ganho = max > 1 ? (n - 1) / (max - 1) : 0;
    return Math.round(basePx * (1 + 0.6 * ganho));
  }

  function desenharRespostas(secao, pergunta) {
    var mural = secao.querySelector('[data-enquete-respostas]');
    if (!mural) return;
    var s = de(pergunta), grupos = agrupar(pergunta);
    var aviso = secao.querySelector('[data-enquete-aviso]');
    if (aviso) {
      var txt = '';
      if (!E().configurada()) txt = 'A enquete ainda não foi configurada. Preencha o config.js (veja o LEIA-ME).';
      else if (s.erro && !s.respostas.length) txt = 'Sem conexão com a enquete. Tentando de novo…';
      else if (!grupos.length) txt = 'aguardando as primeiras respostas…';
      if (aviso.textContent !== txt) aviso.textContent = txt;
      aviso.style.display = txt ? 'block' : 'none';
    }
    var max = grupos.reduce(function (m, g) { return Math.max(m, g.n); }, 1);
    var existentes = {};
    Array.prototype.forEach.call(mural.children, function (el) { existentes[el.getAttribute('data-k')] = el; });
    grupos.forEach(function (g) {
      var el = existentes[g.k];
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.setAttribute('data-k', g.k);
        el.title = 'Clique para esconder esta resposta';
        el.style.cssText = 'all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:baseline;gap:14px;' +
          'padding:0.32em 0.7em;border-radius:999px;background:#fff;color:var(--blue-950);font-family:Poppins,sans-serif;' +
          'font-weight:600;line-height:1.15;box-shadow:var(--shadow-md);max-width:100%;overflow-wrap:anywhere;';
        var t = document.createElement('span');
        t.setAttribute('data-t', '');
        var c = document.createElement('span');
        c.setAttribute('data-c', '');
        c.style.cssText = 'font-size:0.6em;font-weight:700;color:var(--blue-600);';
        el.appendChild(t);
        el.appendChild(c);
        el.addEventListener('click', function (ev) {
          ev.stopPropagation();
          ocultas[pergunta + '|' + g.k] = 1;
          gravarOcultas();
          desenharRespostas(secao, pergunta);
        });
        mural.appendChild(el);
        if (el.animate) el.animate([{ opacity: 0, transform: 'scale(0.8)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(0.2,0,0,1)' });
      }
      delete existentes[g.k];
      var t2 = el.querySelector('[data-t]'), c2 = el.querySelector('[data-c]');
      if (t2.textContent !== g.texto) t2.textContent = g.texto; // texto de terceiros: sempre como texto, nunca como HTML
      var cont = g.n > 1 ? '×' + g.n : '';
      if (c2.textContent !== cont) c2.textContent = cont;
      el.setAttribute('data-px', tamanho(grupos.length, g.n, max));
      el.setAttribute('aria-label', g.texto + (g.n > 1 ? ', ' + g.n + ' respostas' : '') + '. Clique para esconder.');
    });
    for (var k in existentes) existentes[k].remove();
    ajustar(mural);
  }

  // Reduz o tamanho das respostas, aos poucos, até todas caberem no slide.
  function ajustar(mural) {
    var escala = 1;
    for (var i = 0; i < 12; i++) {
      Array.prototype.forEach.call(mural.children, function (el) {
        el.style.fontSize = Math.max(18, Math.round(Number(el.getAttribute('data-px')) * escala)) + 'px';
      });
      if (mural.scrollHeight <= mural.clientHeight + 1) return;
      escala *= 0.9;
    }
  }

  function atualizar(secao, pergunta) {
    desenharQr(secao);
    atualizarContador(secao, pergunta);
    desenharRespostas(secao, pergunta);
  }

  function buscar(secao, pergunta) {
    var s = de(pergunta);
    if (s.buscando || Date.now() - s.ultimaBusca < INTERVALO || !E().configurada()) return;
    s.buscando = true;
    s.ultimaBusca = Date.now();
    E().listar(pergunta, s.ultimoId).then(function (novas) {
      novas.forEach(function (r) {
        if (r.id > s.ultimoId) { s.ultimoId = r.id; s.respostas.push(r); }
      });
      s.erro = '';
    }, function (e) {
      s.erro = (e && e.message) || 'erro';
    }).then(function () {
      s.buscando = false;
      atualizar(secao, pergunta);
    });
  }

  function tique() {
    if (!E()) return;
    var secao = document.querySelector('section[data-enquete][data-deck-active]');
    if (!secao) return;
    var pergunta = secao.getAttribute('data-enquete');
    atualizar(secao, pergunta);
    buscar(secao, pergunta);
  }

  setInterval(tique, 500);
  document.addEventListener('slidechange', function () { setTimeout(tique, 50); });
})();
