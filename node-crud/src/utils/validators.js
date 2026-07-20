// src/utils/validators.js

function isString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isNumber(value) {
  return typeof value === 'number' && !isNaN(value);
}

function validarCamposRegistro(nome, email, senha) {
  if (!isString(nome) || !isString(email) || !isString(senha)) {
    return 'Dados inválidos';
  }
  return null;
}

function validarCamposLogin(email, senha) {
  if (!isString(email) || !isString(senha)) {
    return 'Dados inválidos';
  }
  return null;
}

function validarCamposProduto(nome, preco, quantidade) {
  if (!isString(nome) || isNaN(preco) || isNaN(quantidade)) {
    return 'Dados inválidos';
  }
  return null;
}

function validarCamposProdutoUpdate(preco) {
  if (preco != null && (isNaN(preco) || preco <= 0)) {
    return 'Preço inválido';
  }
  return null;
}

function validarVenda(id, quantidade) {
  if (isNaN(id) || isNaN(quantidade) || quantidade <= 0) {
    return 'Dados inválidos para venda';
  }
  return null;
}

module.exports = {
  validarCamposRegistro,
  validarCamposLogin,
  validarCamposProduto,
  validarCamposProdutoUpdate,
  validarVenda
};
