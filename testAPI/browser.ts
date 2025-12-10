import { setupWorker } from 'msw/browser';
import { handlers } from './handler';

// 워커 생성
export const worker = setupWorker(...handlers);

// 앱 시작 시 실행
if (import.meta.env.DEV) {
  worker.start();
}
