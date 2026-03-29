/**
 * @module UserService
 * @description 사용자 비즈니스 로직
 */

import { User, findAll, findById } from '../models/user';
import * as logger from '../utils/logger';

/**
 * 모든 사용자를 조회한다
 * @returns 사용자 목록
 */
function getAllUsers(): User[] {
  try {
    const users = findAll();
    logger.info('사용자 목록 조회 완료', { count: users.length });
    return users;
  } catch (err) {
    logger.error('사용자 목록 조회 실패', { error: (err as Error).message });
    throw err;
  }
}

/**
 * ID로 사용자를 조회한다
 * @param id - 사용자 ID
 * @returns 사용자 정보
 */
function getUserById(id: number): User | undefined {
  try {
    const user = findById(id);
    if (!user) {
      logger.info('사용자를 찾을 수 없음', { id });
    }
    return user;
  } catch (err) {
    logger.error('사용자 조회 실패', { id, error: (err as Error).message });
    throw err;
  }
}

export { getAllUsers, getUserById };
