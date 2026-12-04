const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');

router.get('/', professorController.listarTodos);
router.get('/:id', professorController.listarPorId);
router.post('/', professorController.salvar);
router.put('/:id', professorController.editar);
router.delete('/:id', professorController.deletar);

module.exports = router;
