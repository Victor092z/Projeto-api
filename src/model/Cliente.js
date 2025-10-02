import { DataTypes } from 'sequelize';
import sequelize from '../db/database.js';

const Cliente = sequelize.define('Cliente', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false
  },
  nome: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  telefone: {
    type: DataTypes.STRING(15),
    allowNull: false
  }
}, {
  tableName: 'clientes',
  timestamps: true
});

export default Cliente;