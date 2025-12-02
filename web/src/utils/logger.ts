// src/utils/logger.ts
import pino from 'pino';
import { DEBUG, RESOURCE_NAME } from '@/lib';

const logger = pino({
  level: DEBUG ? 'debug' : 'info',
  browser: {
    asObject: true,
  },
});

export const log = {
  info: (msg: string, data?: any) => {
    if (DEBUG) logger.info({ resource: RESOURCE_NAME(), ...data }, msg);
  },
  error: (msg: string, data?: any) => {
    logger.error({ resource: RESOURCE_NAME(), ...data }, msg);
  },
  warn: (msg: string, data?: any) => {
    if (DEBUG) logger.warn({ resource: RESOURCE_NAME(), ...data }, msg);
  },
  debug: (msg: string, data?: any) => {
    if (DEBUG) logger.debug({ resource: RESOURCE_NAME(), ...data }, msg);
  },
};
