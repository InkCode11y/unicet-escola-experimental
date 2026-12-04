const express = require('express');
const router = express.Router();
const matriculaController = require('../controllers/matriculaController');

router.get('/', matriculaController.listarTodos);
router.get('/:id', matriculaController.listarPorId);
router.post('/', matriculaController.salvar);
router.put('/:id', matriculaController.editar);
router.delete('/:id', matriculaController.deletar);

module.exports = router;
