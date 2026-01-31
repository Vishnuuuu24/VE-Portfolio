import { randomBytes } from 'crypto';

export const generateNonce = (): string => {
  return randomBytes(16).toString('base64');
};