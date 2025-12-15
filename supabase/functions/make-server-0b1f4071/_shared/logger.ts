type LogLevel = 'info' | 'warn' | 'error';

const log = (level: LogLevel, message: string, context: Record<string, any> = {}) => {
  const logObject = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...context,
  };
  console.log(JSON.stringify(logObject));
};

export const logger = {
  info: (message: string, context?: Record<string, any>) => log('info', message, context),
  warn: (message: string, context?: Record<string_any>) => log('warn', message, context),
  error: (message: string, context?: Record<string, any>) => log('error', message, context),
};
