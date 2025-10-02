import { Router } from 'express';
import ClienteController from '../controller/ClienteController.js';

const router = Router();

router.get('/clientes', ClienteController.findAll);

router.post('/clientes', ClienteController.create);

export default router;