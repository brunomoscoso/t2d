import assert from 'node:assert/strict';
import test from 'node:test';
import { logger, errorSummary, withProgress, withActivity } from '../src/utils/logger';

test('modo normal omite detalhes e mantém avisos numa única linha', (t) => {
  const previous = process.env.LOG_LEVEL;
  t.after(() => {
    if (previous === undefined) delete process.env.LOG_LEVEL;
    else process.env.LOG_LEVEL = previous;
  });
  const debug = t.mock.method(console, 'debug', () => {});
  const warn = t.mock.method(console, 'warn', () => {});
  process.env.LOG_LEVEL = 'info';
  logger.debug('seletor interno');
  logger.warn('PRIT-1: parcial\nConsulte o relatório.');
  assert.equal(debug.mock.callCount(), 0);
  assert.match(
    warn.mock.calls[0].arguments[0],
    /^\[\d+:\d{2}\] AVISO PRIT-1: parcial Consulte o relatório\.$/,
  );
  process.env.LOG_LEVEL = 'debug';
  logger.debug('detalhes');
  assert.equal(debug.mock.callCount(), 1);
  assert.equal(errorSummary(new Error('Timeout\nCall log: seletor')), 'Timeout');
});

test('progresso reduz linhas sem perder o resultado ou esconder falhas', async (t) => {
  const output = t.mock.method(console, 'log', () => {});
  const result = await withProgress('Execuções', 12, async (done) => {
    for (let index = 0; index < 12; index++) done();
    return 'resultado';
  });
  assert.equal(result, 'resultado');
  assert.deepEqual(
    output.mock.calls.map((call) => call.arguments[0].replace(/^\[.*?\] INFO\s+/, '')),
    ['Execuções: 0/12.', 'Execuções: 5/12.', 'Execuções: 10/12.', 'Execuções: 12/12.'],
  );
  await assert.rejects(
    withActivity('Dashboard', async () => {
      throw new Error('falhou');
    }),
    /falhou/,
  );
});
