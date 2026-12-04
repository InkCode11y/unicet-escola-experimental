const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

router.get('/', cursoController.listarTodos);
router.get('/:id', cursoController.listarPorId);
router.post('/', cursoController.salvar);
router.put('/:id', cursoController.editar);
router.delete('/:id', cursoController.deletar);

module.exports = router;
