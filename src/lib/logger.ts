// Production-ready logging system
interface LogEntry {
  timestamp: string;
  level: 'debug' | 'info' | 'warn' | 'error';
  message: string;
  context?: Record<string, unknown>;
  userId?: string;
  sessionId?: string;
}

class Logger {
  private isDevelopment = import.meta.env.DEV;
  private userId?: string;
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
  }

  setUserId(userId: string): void {
    this.userId = userId;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private createLogEntry(
    level: LogEntry['level'],
    message: string,
    context?: Record<string, unknown>
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      context,
      userId: this.userId,
      sessionId: this.sessionId,
    };
  }

  private shouldLog(level: LogEntry['level']): boolean {
    if (this.isDevelopment) return true;
    
    // In production, only log warnings and errors
    return level === 'warn' || level === 'error';
  }

  private formatMessage(entry: LogEntry): string {
    const prefix = `[${entry.timestamp}] [${entry.level.toUpperCase()}]`;
    const userInfo = entry.userId ? ` [User: ${entry.userId}]` : '';
    const contextInfo = entry.context ? ` ${JSON.stringify(entry.context)}` : '';
    
    return `${prefix}${userInfo} ${entry.message}${contextInfo}`;
  }

  private sendToServer(entry: LogEntry): void {
    // In production, send logs to monitoring service
    if (!this.isDevelopment && (entry.level === 'error' || entry.level === 'warn')) {
      fetch('/api/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      }).catch(() => {
        // Silently fail - don't log errors about logging
      });
    }
  }

  debug(message: string, context?: Record<string, unknown>): void {
    const entry = this.createLogEntry('debug', message, context);
    
    if (this.shouldLog('debug')) {
      console.debug(this.formatMessage(entry));
    }
  }

  info(message: string, context?: Record<string, unknown>): void {
    const entry = this.createLogEntry('info', message, context);
    
    if (this.shouldLog('info')) {
      console.info(this.formatMessage(entry));
    }
    
    this.sendToServer(entry);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    const entry = this.createLogEntry('warn', message, context);
    
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage(entry));
    }
    
    this.sendToServer(entry);
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    const errorContext = {
      ...context,
      ...(error && {
        errorName: error.name,
        errorMessage: error.message,
        errorStack: error.stack,
      }),
    };

    const entry = this.createLogEntry('error', message, errorContext);
    
    if (this.shouldLog('error')) {
      console.error(this.formatMessage(entry));
      if (error) console.error(error);
    }
    
    this.sendToServer(entry);
  }

  // Performance logging
  time(label: string): void {
    if (this.isDevelopment) {
      console.time(label);
    }
  }

  timeEnd(label: string): void {
    if (this.isDevelopment) {
      console.timeEnd(label);
    }
  }

  // API request logging
  logApiRequest(method: string, url: string, duration: number, status: number): void {
    const level = status >= 400 ? 'error' : status >= 300 ? 'warn' : 'info';
    
    this[level]('API Request', {
      method,
      url,
      duration,
      status,
    });
  }

  // User action logging
  logUserAction(action: string, details?: Record<string, unknown>): void {
    this.info(`User Action: ${action}`, details);
  }

  // Business logic logging
  logBusinessEvent(event: string, details?: Record<string, unknown>): void {
    this.info(`Business Event: ${event}`, details);
  }
}

// Singleton instance
export const logger = new Logger();

// Performance monitoring decorator
export function logPerformance(target: any, propertyName: string, descriptor: PropertyDescriptor) {
  const method = descriptor.value;

  descriptor.value = function (...args: any[]) {
    const label = `${target.constructor.name}.${propertyName}`;
    logger.time(label);
    
    try {
      const result = method.apply(this, args);
      
      // Handle async methods
      if (result instanceof Promise) {
        return result.finally(() => logger.timeEnd(label));
      }
      
      logger.timeEnd(label);
      return result;
    } catch (error) {
      logger.timeEnd(label);
      logger.error(`Error in ${label}`, error as Error);
      throw error;
    }
  };

  return descriptor;
}