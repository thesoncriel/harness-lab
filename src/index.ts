/**
 * @module Server
 * @description 서버 진입점
 */

import app from './app';
import * as logger from './utils/logger';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`서버가 포트 ${PORT}에서 실행 중입니다`);
});
