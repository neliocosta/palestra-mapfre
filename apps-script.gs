// Enquete ao vivo da palestra: guarda as respostas nesta planilha.
// Cole este arquivo inteiro em Extensões › Apps Script e publique como App da Web
// (passo a passo no LEIA-ME.md). A linha da planilha é o número da resposta: para zerar,
// apague as linhas de respostas (mantenha o cabeçalho) e recarregue o deck.

var ABA = 'respostas';
var PERGUNTAS = ['heroi-vilao', 'felicidade'];
var MAX = 80;

function aba_() {
  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var aba = planilha.getSheetByName(ABA);
  if (!aba) {
    aba = planilha.insertSheet(ABA);
    aba.getRange('A1:D1').setValues([['quando', 'sessao', 'pergunta', 'texto']]);
    aba.getRange('B:D').setNumberFormat('@'); // texto puro: nada vira número, data ou fórmula
    aba.setFrozenRows(1);
  }
  return aba;
}

function json_(dados) {
  return ContentService.createTextOutput(JSON.stringify(dados))
    .setMimeType(ContentService.MimeType.JSON);
}

// Lê as respostas de uma pergunta com id (linha) maior que `depois`.
function doGet(e) {
  var p = (e && e.parameter) || {};
  var sessao = String(p.sessao || '');
  var pergunta = String(p.pergunta || '');
  var depois = Math.max(1, parseInt(p.depois, 10) || 0); // a linha 1 é o cabeçalho
  var aba = aba_();
  var ultima = aba.getLastRow();
  var saida = [];
  if (ultima > depois) {
    var linhas = aba.getRange(depois + 1, 2, ultima - depois, 3).getDisplayValues();
    for (var i = 0; i < linhas.length && saida.length < 500; i++) {
      if (linhas[i][0] === sessao && linhas[i][1] === pergunta) {
        saida.push({ id: depois + 1 + i, texto: linhas[i][2].replace(/^'(?=[=+])/, '') });
      }
    }
  }
  return json_(saida);
}

// Grava uma resposta. O corpo chega como texto contendo JSON: {sessao, pergunta, texto}.
function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (erro) { return json_({ ok: false, erro: 'corpo inválido' }); }
  var sessao = String(d.sessao || '').trim().slice(0, 60);
  var pergunta = String(d.pergunta || '');
  var texto = String(d.texto || '').replace(/\s+/g, ' ').trim().slice(0, MAX);
  if (!sessao || !texto || PERGUNTAS.indexOf(pergunta) < 0) return json_({ ok: false, erro: 'resposta inválida' });
  if (/^[=+]/.test(texto)) texto = "'" + texto; // impede que a planilha leia a resposta como fórmula

  var trava = LockService.getScriptLock();
  try { trava.waitLock(10000); } catch (erro) { return json_({ ok: false, erro: 'ocupado' }); }
  try {
    var aba = aba_();
    aba.getRange(aba.getLastRow() + 1, 1, 1, 4).setValues([[new Date(), sessao, pergunta, texto]]);
    SpreadsheetApp.flush();
  } finally {
    trava.releaseLock();
  }
  return json_({ ok: true });
}

