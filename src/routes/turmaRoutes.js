const express = require('express');
const router = express.Router();
const turmaController = require('../controllers/turmaController');

router.get('/', turmaController.listarTodos);
router.get('/:id', turmaController.listarPorId);
router.post('/', turmaController.salvar);
router.put('/:id', turmaController.editar);
router.delete('/:id', turmaController.deletar);

module.exports = router;
