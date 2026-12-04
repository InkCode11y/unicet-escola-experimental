const express = require('express');
const router = express.Router();
const estudanteController = require('../controllers/estudanteController');

router.get('/', estudanteController.listarTodos);
router.get('/:id', estudanteController.listarPorId);
router.post('/', estudanteController.salvar);
router.put('/:id', estudanteController.editar);
router.delete('/:id', estudanteController.deletar);

module.exports = router;
