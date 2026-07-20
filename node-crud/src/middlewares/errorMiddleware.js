// src/middlewares/errorMiddleware.js
const logger = require('../utils/logger');

// Middleware global de tratamento de erros
function errorMiddleware(err, req, res, next) {
  logger.error('Erro detectado', err);

  const status = err.status || 500;
  const mensagem = err.message || 'Erro Interno';
  
  return res.status(status).json({
    success: false,
    mensagem: mensagem,
    erro: err.details || null
  });
}

// Helper class para criar erros operacionais personalizados
class AppError extends Error {
  constructor(message, status, details = null) {
    super(message);
    this.status = status;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = { errorMiddleware, AppError };
