const express = require('express');
const router = express.Router();
const FrequenciaController = require('../controllers/FrequenciaController');

// Rotas explícitas com a base/frequencia
router.get('/', FrequenciaController.listarTodos);
router.get('/:id', FrequenciaController.listarPorId);
router.post('/', FrequenciaController.salvar);
router.put('/:id', FrequenciaController.editar);
router.delete('/:id', FrequenciaController.deletar);

module.exports = router;
