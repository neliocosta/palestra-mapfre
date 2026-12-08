// Enquete ao vivo: acesso às respostas guardadas na planilha Google (via Apps Script).
// Usado pelo deck (index.html) e pela página do participante (responder.html).
(function () {
  'use strict';

  var cfg = window.ENQUETE_CONFIG || {};
  var base = String(cfg.appsScriptUrl || '').trim();
  var sessao = String(cfg.sessao || 'geral').trim().slice(0, 60) || 'geral';
  var MAX = 80;

  var PERGUNTAS = {
    'heroi-vilao': 'Dinheiro é o herói ou o vilão?',
    'felicidade': 'Dinheiro traz felicidade?'
  };

  function configurada() {
    return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(base);
  }

  function comPrazo(promessa, ms) {
    return new Promise(function (ok, erro) {
      var t = setTimeout(function () { erro(new Error('tempo esgotado')); }, ms);
      promessa.then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); erro(e); });
    });
  }

  // Grava uma resposta. Rejeita com uma mensagem legível se não der certo.
  function enviar(pergunta, texto) {
    texto = String(texto || '').replace(/\s+/g, ' ').trim().slice(0, MAX);
    if (!PERGUNTAS[pergunta]) return Promise.reject(new Error('Pergunta desconhecida.'));
    if (!texto) return Promise.reject(new Error('Escreva uma resposta antes de enviar.'));
    if (!configurada()) return Promise.reject(new Error('A enquete ainda não foi configurada.'));
    // Corpo como texto simples: o Apps Script não responde à checagem prévia (preflight) do navegador.
    return comPrazo(fetch(base, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ sessao: sessao, pergunta: pergunta, texto: texto })
    }), 20000).then(function (r) {
      if (!r.ok) throw new Error('Não foi possível enviar (erro ' + r.status + '). Tente de novo.');
      return r.json().catch(function () { return {}; });
    }, function () {
      throw new Error('Sem conexão. Verifique a internet e tente de novo.');
    }).then(function (d) {
      if (!d || d.ok !== true) throw new Error('Não foi possível enviar. Tente de novo.');
    });
  }

  // Lista as respostas de uma pergunta com id maior que `depoisDe`, em ordem de chegada.
  function listar(pergunta, depoisDe) {
    if (!configurada()) return Promise.reject(new Error('A enquete ainda não foi configurada.'));
    var q = '?sessao=' + encodeURIComponent(sessao) +
      '&pergunta=' + encodeURIComponent(pergunta) +
      '&depois=' + (Number(depoisDe) || 0);
    return comPrazo(fetch(base + q), 10000)
      .then(function (r) {
        if (!r.ok) throw new Error('erro ' + r.status);
        return r.json();
      })
      .then(function (linhas) {
        return (Array.isArray(linhas) ? linhas : []).filter(function (l) {
          return l && typeof l.id === 'number' && typeof l.texto === 'string';
        });
      });
  }

  // Endereço da página do participante para uma pergunta.
  function urlResposta(pergunta) {
    var raiz = String(cfg.urlPublica || '').trim();
    if (raiz && !/\/$/.test(raiz)) raiz += '/';
    var u = new URL('responder.html', raiz || window.location.href);
    u.hash = '';
    u.search = pergunta ? '?p=' + encodeURIComponent(pergunta) : '';
    return u.href;
  }

  window.Enquete = {
    PERGUNTAS: PERGUNTAS,
    MAX: MAX,
    sessao: sessao,
    configurada: configurada,
    enviar: enviar,
    listar: listar,
    urlResposta: urlResposta
  };
})();
