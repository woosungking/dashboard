import { setupServer } from 'msw/node';
import { handlers } from './handler';

export const server = setupServer(...handlers);

// Jest나 Vitest에서 beforeAll, afterAll에 사용
