/**
 * @module App
 * @description Express 애플리케이션 설정
 */

import express from 'express';
import userRouter from './api/user';
import { initTable } from './models/user';

const app = express();

app.use(express.json());

// 라우트 등록
app.use('/api/user', userRouter);

// DB 테이블 초기화
initTable();

export default app;
