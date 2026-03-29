/**
 * @module logger
 * @description 애플리케이션 로깅 유틸리티
 */

interface LogEntry {
  level: string;
  timestamp: string;
  message: string;
  meta?: Record<string, unknown>;
}

/**
 * 정보 레벨 로그를 출력한다
 * @param message - 로그 메시지
 * @param meta - 추가 메타데이터
 */
function info(message: string, meta?: Record<string, unknown>): void {
  const entry: LogEntry = { level: 'info', timestamp: new Date().toISOString(), message };
  if (meta) entry.meta = meta;
  process.stdout.write(JSON.stringify(entry) + '\n');
}

/**
 * 에러 레벨 로그를 출력한다
 * @param message - 로그 메시지
 * @param meta - 추가 메타데이터
 */
function error(message: string, meta?: Record<string, unknown>): void {
  const entry: LogEntry = { level: 'error', timestamp: new Date().toISOString(), message };
  if (meta) entry.meta = meta;
  process.stderr.write(JSON.stringify(entry) + '\n');
}

export { info, error };
