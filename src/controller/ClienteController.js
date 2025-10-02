import Cliente from '../model/Cliente.js';

class ClienteController {
  static async findAll(req, res) {
    try {
      const clientes = await Cliente.findAll();
      res.status(200).json(clientes);
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
      res.status(500).json({ error: 'Erro interno do servidor.' });
    }
  }

  static async create(req, res) {
    try {
      const { nome, email, telefone } = req.body;
      if (!nome || !email || !telefone) {
        return res.status(400).json({ error: 'Todos os campos (nome, email, telefone) são obrigatórios.' });
      }
      const novoCliente = await Cliente.create({ nome, email, telefone });
      res.status(201).json(novoCliente);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({ error: 'O email informado já está em uso.' });
      }
      console.error('Erro ao criar cliente:', error);
      res.status(500).json({ error: 'Erro interno do servidor.' });
    }
  }
}

export default ClienteController;