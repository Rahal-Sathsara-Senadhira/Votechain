import crypto from 'crypto';
export const sha256Hex = (s) => crypto.createHash('sha256').update(s).digest('hex');
export const zeros = (n) => '0'.repeat(n);
