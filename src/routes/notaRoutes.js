const express = require('express');
const router = express.Router();
const notaController = require('../controllers/notaController');

router.get('/', notaController.listarTodos);
router.get('/:id', notaController.listarPorId);
router.post('/', notaController.salvar);
router.put('/:id', notaController.editar);
router.delete('/:id', notaController.deletar);

module.exports = router;
