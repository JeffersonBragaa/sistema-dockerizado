// src/routes/produtoRoutes.js
const { Router } = require('express');
const produtoController = require('../controllers/produtoController');
const { verificarToken } = require('../middlewares/authMiddleware');

const router = Router();

// Todas as rotas de produtos exigem token
router.use(verificarToken);

router.get('/produtosAll', produtoController.listarTodos);
router.get('/produto/:id', produtoController.buscarPorId);
router.post('/cadastrar-produto', produtoController.cadastrar);
router.post('/produtos/:id/vender', produtoController.vender);
router.delete('/remover-produto/:id', produtoController.deletar);
router.put('/atualizar-produto/:id', produtoController.atualizar);

module.exports = router;
