import { RegisterSchema, LoginSchema } from '../validations/auth.schema.js';
import {
  findUserByEmailOrUsername,
  createUser,
  verifyPassword,
  signJwt,
  isEmailTaken,
  isUsernameTaken,
  markLastLogin
} from '../services/auth.service.js';

export async function register(req, res, next) {
  try {
    const parsed = RegisterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.flatten() });
    }

    const { email, username, password, dob } = parsed.data;

    // (Optional pre-checks; unique index will also enforce this)
    if (await isEmailTaken(email)) return res.status(409).json({ error: 'email_exists' });
    if (await isUsernameTaken(username)) return res.status(409).json({ error: 'username_exists' });

    const user = await createUser({ email, username, password, dob });

    const token = signJwt({
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role
    });

    return res.status(201).json({ token, user });
  } catch (e) {
    if (e.code === 'email_exists' || e.code === 'username_exists') {
      return res.status(409).json({ error: e.code });
    }
    next(e);
  }
}

export async function login(req, res, next) {
  try {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.flatten() });
    }

    const { identifier, password } = parsed.data;

    const user = await findUserByEmailOrUsername(identifier, true);
    if (!user) return res.status(401).json({ error: 'invalid_credentials' });

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'invalid_credentials' });

    await markLastLogin(user.id);

    const token = signJwt({
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role
    });

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
        dob: user.dob,
        registeredAt: user.registeredAt,
        lastLoginAt: new Date() // just updated
      }
    });
  } catch (e) {
    next(e);
  }
}

export async function me(req, res) {
  // req.user comes from JWT middleware; contains id/email/username/role
  res.json({ user: req.user });
}
