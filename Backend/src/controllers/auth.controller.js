import { RegisterSchema, LoginSchema } from '../validations/auth.schema.js';
import { findUserByEmail, createUser, verifyPassword, signJwt } from '../services/auth.service.js';

export async function register(req, res, next) {
  try {
    const parsed = RegisterSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const { email, password, name = '' } = parsed.data;
    const existing = await findUserByEmail(email);
    if (existing) return res.status(409).json({ error: 'email_exists' });

    const user = await createUser({ email, password, name });
    const token = signJwt({ id: user.id, email: user.email, role: user.role });

    res.status(201).json({ token, user });
  } catch (e) { next(e); }
}

export async function login(req, res, next) {
  try {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const { email, password } = parsed.data;
    const user = await findUserByEmail(email, true);
    if (!user) return res.status(401).json({ error: 'invalid_credentials' });

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'invalid_credentials' });

    const token = signJwt({ id: user.id, email: user.email, role: user.role });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  } catch (e) { next(e); }
}

export async function me(req, res) {
  res.json({ user: req.user });
}
