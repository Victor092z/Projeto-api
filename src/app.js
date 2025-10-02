import express from 'express';
import sequelize from './db/database.js';
import clienteRoutes from './routes/clienteRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api', clienteRoutes);

async function main() {
  try {
    await sequelize.sync({ alter: true });
    console.log('Banco de dados sincronizado com sucesso!');
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Não foi possível conectar ao banco de dados:', error);
  }
}

main();