/**
 * @module UserRouter
 * @description 사용자 API 라우트
 */

import { Router, Request, Response } from 'express';
import * as userService from '../services/userService';
import * as logger from '../utils/logger';

const router = Router();

/**
 * GET /api/user
 * 모든 사용자 목록을 반환한다
 */
router.get('/', (req: Request, res: Response) => {
  try {
    const users = userService.getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    logger.error('GET /api/user 처리 실패', { error: (err as Error).message });
    res.status(500).json({ success: false, error: '사용자 목록을 불러올 수 없습니다' });
  }
});

/**
 * GET /api/user/:id
 * 특정 사용자 정보를 반환한다
 */
router.get('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ success: false, error: '유효하지 않은 사용자 ID입니다' });
      return;
    }
    const user = userService.getUserById(id);
    if (!user) {
      res.status(404).json({ success: false, error: '사용자를 찾을 수 없습니다' });
      return;
    }
    res.json({ success: true, data: user });
  } catch (err) {
    logger.error('GET /api/user/:id 처리 실패', { error: (err as Error).message });
    res.status(500).json({ success: false, error: '사용자 정보를 불러올 수 없습니다' });
  }
});

export default router;
