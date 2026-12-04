const express = require('express');
const router = express.Router();
const ProjetosController = require('../controllers/ProjetosController');

// Rotas explícitas com a base/projetos
router.get('/', ProjetosController.listarTodos);
router.get('/:id', ProjetosController.listarPorId);
router.post('/', ProjetosController.salvar);
router.put('/:id', ProjetosController.editar);
router.delete('/:id', ProjetosController.deletar);

module.exports = router;