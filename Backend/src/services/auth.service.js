import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export async function findUserByEmail(email, includePassword = false) {
  if (includePassword) {
    const doc = await User.findOne({ email });
    if (!doc) return null;
    return {
      id: doc._id.toString(),
      email: doc.email,
      name: doc.name,
      role: doc.role,
      passwordHash: doc.passwordHash
    };
  }
  const lean = await User.findOne({ email }).lean();
  if (!lean) return null;
  return { id: lean._id.toString(), email: lean.email, name: lean.name, role: lean.role };
}

export async function createUser({ email, password, name }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const created = await User.create({ email, passwordHash, name });
  return { id: created._id.toString(), email: created.email, name: created.name, role: created.role };
}

export async function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

export function signJwt(payload, opts = {}) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d', ...opts });
}
