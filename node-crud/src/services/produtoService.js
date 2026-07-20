// src/services/produtoService.js
const pool = require('../utils/db');
const { AppError } = require('../middlewares/errorMiddleware');

async function cadastrarProd(prod, user_id) {
  const sql = `
    INSERT INTO produtos (nome, preco, quantidade, user_id)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const values = [prod.nome, prod.preco, prod.quantidade, user_id];
  try {
    const result = await pool.query(sql, values);
    return result.rows[0];
  } catch (erro) {
    if (erro.code === '23505') {
      throw new AppError('Já existe um produto com esse nome', 400);
    }
    throw new AppError('Erro ao cadastrar produto', 500, erro);
  }
}

async function mostraProdutosAll(user_id, ordenacao) {
  let orderByClause = 'ORDER BY criado_em DESC';
  
  if (ordenacao === 'preco_asc') orderByClause = 'ORDER BY preco ASC';
  else if (ordenacao === 'preco_desc') orderByClause = 'ORDER BY preco DESC';
  else if (ordenacao === 'data_asc') orderByClause = 'ORDER BY criado_em ASC';
  else if (ordenacao === 'data_desc') orderByClause = 'ORDER BY criado_em DESC';

  const sql = `
    SELECT * FROM produtos
    WHERE user_id = $1
    ${orderByClause}
  `;

  const result = await pool.query(sql, [user_id]);
  if (result.rowCount === 0) {
    throw new AppError('Nenhum produto cadastrado no sistema', 404);
  }
  return result.rows;
}

async function mostraProdutoId(id, user_id) {
  const sql = `
    SELECT * FROM produtos
    WHERE id = $1 AND user_id = $2
  `;
  const result = await pool.query(sql, [id, user_id]);
  if (result.rowCount === 0) {
    throw new AppError('Produto não encontrado', 404);
  }
  return result.rows[0];
}

async function deletaProduto(id, user_id) {
  const sql = `
    DELETE FROM produtos
    WHERE id = $1 AND user_id = $2
    RETURNING *
  `;

  const result = await pool.query(sql, [id, user_id]);
  if (result.rowCount === 0) {
    throw new AppError('Produto não foi encontrado', 404);
  }
  return result.rows[0];
}

async function venderProduto(prod, user_id) {
  const sql_verifica = `
    SELECT * FROM produtos
    WHERE id = $1 AND user_id = $2
  `;
  const produto = await pool.query(sql_verifica, [prod.id, user_id]);

  if (produto.rowCount === 0) {
    throw new AppError('Produto não encontrado', 404);
  }
  
  if (produto.rows[0].quantidade < prod.quantidade) {
    throw new AppError('Estoque insuficiente', 400);
  }

  const sql_update = `
    UPDATE produtos
    SET quantidade = quantidade - $2
    WHERE id = $1 AND user_id = $3
    RETURNING *
  `;
  
  try {
    const result = await pool.query(sql_update, [prod.id, prod.quantidade, user_id]);
    return result.rows[0];
  } catch(erro) {
      throw new AppError('Erro ao vender produto', 500, erro);
  }
}

async function atualizaProduto(prod, user_id) {
  const sql = `
    UPDATE produtos
    SET 
      nome = COALESCE($2, nome),
      preco = COALESCE($3, preco),
      quantidade = COALESCE($4, quantidade)
    WHERE id = $1 AND user_id = $5
    RETURNING *
  `;
  const values = [prod.id, prod.nome, prod.preco, prod.quantidade, user_id];
  try {
    const result = await pool.query(sql, values);
    if (result.rowCount === 0) {
      throw new AppError('Produto Não Encontrado', 404);
    }
    return result.rows[0];
  } catch (erro) {
    if (erro.code === '23505') {
      throw new AppError('Já existe produto com esse nome', 400);
    }
    throw new AppError('Erro ao atualizar produto', 500, erro);
  }
}

module.exports = {
  cadastrarProd,
  mostraProdutosAll,
  mostraProdutoId,
  deletaProduto,
  venderProduto, 
  atualizaProduto
};
