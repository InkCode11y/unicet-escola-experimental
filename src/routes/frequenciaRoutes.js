const express = require('express');
const router = express.Router();
const frequenciaController = require('../controllers/frequenciaController');

router.get('/', frequenciaController.listarTodos);
router.get('/:id', frequenciaController.listarPorId);
router.post('/', frequenciaController.salvar);
router.put('/:id', frequenciaController.editar);
router.delete('/:id', frequenciaController.deletar);

module.exports = router;
