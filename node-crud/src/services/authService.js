// src/services/authService.js
const pool = require('../utils/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { AppError } = require('../middlewares/errorMiddleware');

async function cadastrarUsuario(nome, email, senha) {
  const senhaHash = await bcrypt.hash(senha, 10);

  const sql = `
    INSERT INTO usuarios (nome, email, senha)
    VALUES ($1, $2, $3)
    RETURNING id, nome, email, criado_em
  `;

  try {
    const result = await pool.query(sql, [nome, email, senhaHash]);
    return result.rows[0];
  } catch (erro) {
    if (erro.code === '23505') {
      throw new AppError('Já existe um usuário com esse email', 400);
    }
    throw new AppError('Erro ao cadastrar usuário', 500, erro);
  }
}

async function buscarPorEmail(email) {
  const sql = `SELECT * FROM usuarios WHERE email = $1`;
  const result = await pool.query(sql, [email]);
  return result.rows[0] || null;
}

async function loginUsuario(email, senha) {
  const usuario = await buscarPorEmail(email);

  if (!usuario) {
    throw new AppError('Email ou senha incorretos', 401);
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha);

  if (!senhaValida) {
    throw new AppError('Email ou senha incorretos', 401);
  }

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    }
  };
}

module.exports = { cadastrarUsuario, buscarPorEmail, loginUsuario };
