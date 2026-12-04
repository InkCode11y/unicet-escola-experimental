const express = require('express');
const router = express.Router();
const disciplinaController = require('../controllers/disciplinaController');

router.get('/', disciplinaController.listarTodos);
router.get('/:id', disciplinaController.listarPorId);
router.post('/', disciplinaController.salvar);
router.put('/:id', disciplinaController.editar);
router.delete('/:id', disciplinaController.deletar);

module.exports = router;
