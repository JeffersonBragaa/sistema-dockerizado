require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const produtoRoutes = require('./routes/produtoRoutes');
const { errorMiddleware } = require('./middlewares/errorMiddleware');
const logger = require('./utils/logger');

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:4200'
}));

app.use(express.json());

// Registro das rotas
app.use('/auth', authRoutes);
app.use('/', produtoRoutes); // As rotas de produto estavam na raiz

// Middleware global de tratamento de erros (deve ser o último app.use)
app.use(errorMiddleware);

const port = process.env.PORT || 3000;
const host = process.env.HOST || '0.0.0.0';

app.listen(port, host, () => {
  logger.info(`Servidor rodando em http://${host}:${port}`);
});