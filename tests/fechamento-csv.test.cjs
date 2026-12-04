const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, writeFileSync } = require('node:fs');
const vm = require('node:vm');

test('os quatro arquivos de faltas têm cinco colunas sem cabeçalho ou motivo', async () => {
  const html = readFileSync('src/public/Movimentacoes.html', 'utf8').replace(/\r\n/g, '\n');
  const inicio = html.indexOf('    function campoCsv(valor) {');
  const fim = html.indexOf("    $('baixar-antecipados').addEventListener", inicio);
  assert.ok(inicio >= 0 && fim > inicio);

  const linhas = [
    { ano: 2026, codDisciplina: 'MAT0001', data: '02/12/2026', horarioInicio: '07:00', matricula: '12345678', motivo: 'com responsável', emailPai: 'familia@example.com' },
    { ano: 2026, codDisciplina: 'POR0002', data: '02/12/2026', horarioInicio: '07:50', matricula: '87654321', motivo: 'atraso', emailPai: 'familia@example.com' }
  ];
  const fechamento = { data: '2026-12-02', aulasAntecipados: linhas, aulasAtrasados: linhas, aulasFaltasDia: linhas, aulasGeral: linhas, turmasSemGrade: [] };
  const baixados = [];
  let blobAtual;
  const elementos = new Map();
  const contexto = {
    Blob,
    URL: { createObjectURL(blob) { blobAtual = blob; return 'blob:teste'; }, revokeObjectURL() {} },
    document: {
      body: { appendChild() {} },
      createElement() { return { click() { baixados.push({ nome: this.download, blob: blobAtual }); }, remove() {} }; }
    },
    $(id) { if (!elementos.has(id)) elementos.set(id, { value: '2026-12-02', disabled: false }); return elementos.get(id); },
    mostrarMensagemFechamento() {},
    api: { get: async () => ({ success: true, data: fechamento }) }
  };
  vm.runInNewContext(html.slice(inicio, fim), contexto);

  const esperado = '"2026";"MAT0001";"02/12/2026";"07:00";"12345678"\r\n' +
    '"2026";"POR0002";"02/12/2026";"07:50";"87654321"';
  for (const [tipo, nome] of [['antecipados', 'antecipados'], ['atrasados', 'atrasados'], ['faltas-gerais', 'faltas-dia-inteiro'], ['geral', 'geral']]) {
    baixados.length = 0;
    await contexto.gerarArquivos(tipo);
    assert.equal(baixados.length, 2);
    assert.equal(baixados[0].nome, `fechamento-2026-12-02-${nome}.csv`);
    const conteudo = Buffer.from(await baixados[0].blob.arrayBuffer());
    assert.deepEqual(conteudo.subarray(0, 3), Buffer.from([0xef, 0xbb, 0xbf]));
    assert.equal(conteudo.subarray(3).toString('utf8'), esperado);
    assert.match(await baixados[1].blob.text(), /E-mails dos pais\r\n"familia@example\.com"/);
    if (tipo === 'geral' && process.env.EXEMPLO_CSV_FECHAMENTO) writeFileSync(process.env.EXEMPLO_CSV_FECHAMENTO, conteudo);
  }
});
