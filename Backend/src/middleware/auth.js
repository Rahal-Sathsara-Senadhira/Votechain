import jwt from 'jsonwebtoken';

export const auth = (required = true) => (req, res, next) => {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) {
    if (required) return res.status(401).json({ error: 'missing_token' });
    req.user = null;
    return next();
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    if (required) return res.status(401).json({ error: 'invalid_token' });
    req.user = null;
    return next();
  }
};
