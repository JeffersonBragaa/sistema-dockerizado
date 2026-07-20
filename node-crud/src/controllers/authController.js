// src/controllers/authController.js
const authService = require('../services/authService');
const { validarCamposRegistro, validarCamposLogin } = require('../utils/validators');
const { AppError } = require('../middlewares/errorMiddleware');

async function cadastro(req, res, next) {
  try {
    const { nome, email, senha } = req.body;
    
    const erroValidacao = validarCamposRegistro(nome, email, senha);
    if (erroValidacao) {
      throw new AppError(erroValidacao, 400);
    }

    const usuario = await authService.cadastrarUsuario(nome, email, senha);

    return res.status(201).json({
      success: true,
      mensagem: 'Usuário cadastrado com sucesso',
      dados: usuario
    });
  } catch (erro) {
    next(erro);
  }
}

async function login(req, res, next) {
  try {
    const { email, senha } = req.body;

    const erroValidacao = validarCamposLogin(email, senha);
    if (erroValidacao) {
      throw new AppError(erroValidacao, 400);
    }

    const dados = await authService.loginUsuario(email, senha);

    return res.status(200).json({
      success: true,
      mensagem: 'Login realizado com sucesso',
      dados: dados
    });
  } catch (erro) {
    next(erro);
  }
}

module.exports = { cadastro, login };
