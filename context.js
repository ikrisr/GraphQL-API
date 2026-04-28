const jwt = require('jsonwebtoken');
const User = require('./models/User');

// Mismo secret que usa el Backend (Controllers/auth.js)
const JWT_SECRET = process.env.JWT_SECRET || 'ticoautoscr-secret-key';

/**
 * Función de contexto para Apollo Server.
 * Lee el JWT del header Authorization, verifica con el mismo secret
 * que el REST API y carga el usuario desde la BD.
 * Si no hay token o es inválido, user = null.
 */
const buildContext = async ({ req }) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return { user: null };

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.userId);
    return { user: user || null };
  } catch {
    return { user: null };
  }
};

module.exports = { buildContext };
