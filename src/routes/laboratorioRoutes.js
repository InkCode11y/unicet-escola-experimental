const express = require('express');
const router = express.Router();
const laboratorioController = require('../controllers/laboratorioController');

router.get('/', laboratorioController.listarTodos);
router.get('/:id', laboratorioController.listarPorId);
router.post('/', laboratorioController.salvar);
router.put('/:id', laboratorioController.editar);
router.delete('/:id', laboratorioController.deletar);

module.exports = router;
