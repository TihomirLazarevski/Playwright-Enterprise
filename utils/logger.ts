type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

export class Logger {
  constructor(private readonly scope: string) {}

  private write(level: LogLevel, message: string): void {
    const entry = JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      scope: this.scope,
      message,
    });

    if (level === 'ERROR') {
      console.error(entry);
    } else if (level === 'WARN') {
      console.warn(entry);
    } else {
      console.log(entry);
    }
  }

  info(message: string): void {
    this.write('INFO', message);
  }

  warn(message: string): void {
    this.write('WARN', message);
  }

  error(message: string): void {
    this.write('ERROR', message);
  }

  debug(message: string): void {
    if (process.env.DEBUG_LOGS === 'true') {
      this.write('DEBUG', message);
    }
  }
}
