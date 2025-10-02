import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('clientes_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
  port: 3308,
});

export default sequelize;