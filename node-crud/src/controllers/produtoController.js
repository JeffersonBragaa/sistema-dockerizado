// src/controllers/produtoController.js
const produtoService = require('../services/produtoService');
const { validarCamposProduto, validarVenda, validarCamposProdutoUpdate } = require('../utils/validators');
const { AppError } = require('../middlewares/errorMiddleware');

async function listarTodos(req, res, next) {
  try {
    const { ordenacao } = req.query;
    const user_id = req.usuario.id;

    const ordenacoesPermitidas = ["preco_asc", "preco_desc", "data_asc", "data_desc"];
    const ordenacaoValida = ordenacoesPermitidas.includes(ordenacao) ? ordenacao : null;

    const produtos = await produtoService.mostraProdutosAll(user_id, ordenacaoValida);

    return res.status(200).json({
      success: true,
      mensagem: 'Produtos encontrados',
      dados: produtos
    });
  } catch (erro) {
    next(erro);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user_id = req.usuario.id;

    if (isNaN(id)) {
      throw new AppError('ID inválido', 400);
    }

    const produto = await produtoService.mostraProdutoId(id, user_id);

    return res.status(200).json({
      success: true,
      mensagem: 'Produto encontrado',
      dados: produto
    });
  } catch (erro) {
    next(erro);
  }
}

async function cadastrar(req, res, next) {
  try {
    const { nome, preco, quantidade } = req.body;
    const user_id = req.usuario.id;

    const erroValidacao = validarCamposProduto(nome, preco, quantidade);
    if (erroValidacao) {
      throw new AppError(erroValidacao, 400);
    }

    const prod = {
      nome,
      preco: Number(preco),
      quantidade: Number(quantidade)
    };

    const produto = await produtoService.cadastrarProd(prod, user_id);

    return res.status(201).json({
      success: true,
      mensagem: 'Produto cadastrado com sucesso',
      dados: produto
    });
  } catch (erro) {
    next(erro);
  }
}

async function vender(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { quantidade } = req.body;
    const user_id = req.usuario.id;

    const erroValidacao = validarVenda(id, quantidade);
    if (erroValidacao) {
      throw new AppError(erroValidacao, 400);
    }

    const prod = {
      id,
      quantidade: Number(quantidade)
    };

    const produto = await produtoService.venderProduto(prod, user_id);

    return res.status(200).json({
      success: true,
      mensagem: 'Venda realizada com sucesso',
      dados: produto
    });
  } catch (erro) {
    next(erro);
  }
}

async function deletar(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user_id = req.usuario.id;

    if (isNaN(id)) {
      throw new AppError('ID inválido', 400);
    }

    const produto = await produtoService.deletaProduto(id, user_id);

    return res.status(200).json({
      success: true,
      mensagem: 'Produto excluído com sucesso',
      dados: produto
    });
  } catch (erro) {
    next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user_id = req.usuario.id;
    const { nome, preco, quantidade } = req.body;

    if (isNaN(id)) {
      throw new AppError('ID inválido', 400);
    }

    const erroValidacao = validarCamposProdutoUpdate(preco);
    if (erroValidacao) {
      throw new AppError(erroValidacao, 400);
    }

    const prod = {
      id,
      nome: nome ?? null,
      preco: preco != null ? Number(preco) : null,
      quantidade: quantidade != null ? Number(quantidade) : null
    };

    const produto = await produtoService.atualizaProduto(prod, user_id);

    return res.status(200).json({
      success: true,
      mensagem: 'Produto atualizado com sucesso',
      dados: produto
    });
  } catch (erro) {
    next(erro);
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  cadastrar,
  vender,
  deletar,
  atualizar
};
