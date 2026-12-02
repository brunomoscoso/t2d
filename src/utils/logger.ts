const started = performance.now();
let lastOutput = started;

export function errorSummary(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).split(/\r?\n/)[0].trim();
}

function emit(level: string, message: string): void {
  lastOutput = performance.now();
  const seconds = Math.floor((lastOutput - started) / 1000);
  const elapsed = `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
  const line = `[${elapsed}] ${level.padEnd(5)} ${message.replace(/\s+/g, ' ').trim()}`;
  if (level === 'ERRO') console.error(line);
  else if (level === 'AVISO') console.warn(line);
  else console.log(line);
}

export const logger = {
  info: (message: string) => emit('INFO', message),
  warn: (message: string) => emit('AVISO', message),
  error: (message: string) => emit('ERRO', message),
  debug: (...details: unknown[]) => {
    if (process.env.LOG_LEVEL?.toLowerCase() === 'debug') console.debug('[DEBUG]', ...details);
  },
};

// Confirma atividade durante esperas longas, sem uma linha por seletor ou tentativa.
export async function withActivity<T>(message: string, work: () => Promise<T>): Promise<T> {
  const timer = setInterval(() => {
    if (performance.now() - lastOutput >= 30000) logger.info(`${message} — a aguardar resposta.`);
  }, 30000);
  timer.unref();
  try {
    return await work();
  } finally {
    clearInterval(timer);
  }
}

export async function withProgress<T>(
  label: string,
  total: number,
  work: (done: () => void) => Promise<T>,
): Promise<T> {
  let completed = 0;
  logger.info(`${label}: 0/${total}.`);
  return withActivity(label, () =>
    work(() => {
      completed++;
      if (completed % 5 === 0 || completed === total)
        logger.info(`${label}: ${completed}/${total}.`);
    }),
  );
}
