import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export async function findUserByEmailOrUsername(identifier, includePassword = false) {
  const query = {
    $or: [{ email: identifier.toLowerCase() }, { username: identifier.toLowerCase() }]
  };

  if (includePassword) {
    const doc = await User.findOne(query);
    if (!doc) return null;
    return {
      id: doc._id.toString(),
      email: doc.email,
      username: doc.username,
      role: doc.role,
      dob: doc.dob,
      registeredAt: doc.createdAt,
      lastLoginAt: doc.lastLoginAt,
      passwordHash: doc.passwordHash
    };
  }

  const lean = await User.findOne(query).lean();
  if (!lean) return null;
  return {
    id: lean._id.toString(),
    email: lean.email,
    username: lean.username,
    role: lean.role,
    dob: lean.dob,
    registeredAt: lean.createdAt,
    lastLoginAt: lean.lastLoginAt
  };
}

export async function isEmailTaken(email) {
  return !!(await User.exists({ email: email.toLowerCase() }));
}

export async function isUsernameTaken(username) {
  return !!(await User.exists({ username: username.toLowerCase() }));
}

export async function createUser({ email, username, password, dob }) {
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const created = await User.create({
      email: email.toLowerCase(),
      username: username.toLowerCase(),
      passwordHash,
      dob
    });
    return created.toSafeJSON();
  } catch (e) {
    // Duplicate key error from Mongo
    if (e && e.code === 11000) {
      if (e.keyPattern?.email) {
        const err = new Error('email_exists');
        err.status = 409; err.code = 'email_exists';
        throw err;
      }
      if (e.keyPattern?.username) {
        const err = new Error('username_exists');
        err.status = 409; err.code = 'username_exists';
        throw err;
      }
    }
    throw e;
  }
}

export async function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

export function signJwt(payload, opts = {}) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d', ...opts });
}

export async function markLastLogin(userId) {
  await User.findByIdAndUpdate(
    userId,
    { $set: { lastLoginAt: new Date() } },
    { new: true }
  );
}
