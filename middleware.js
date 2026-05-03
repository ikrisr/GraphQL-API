const jwt = require('jsonwebtoken');
const User = require('./models/User');


const JWT_SECRET = process.env.JWT_SECRET || 'ticoautoscr-secret-key';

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