const jwt = require('jsonwebtoken');
const { AppError } = require('./errorMiddleware');

function verificarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next(new AppError('Token não fornecido', 401));
  }

  jwt.verify(token, process.env.JWT_SECRET, (erro, usuario) => {
    if (erro) {
      return next(new AppError('Token inválido ou expirado', 403));
    }
    req.usuario = usuario;
    next();
  });
}

module.exports = { verificarToken };
