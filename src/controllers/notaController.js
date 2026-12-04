const Nota = require('../models/notaModel');

const notaController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Lista todos os registros de notas'
    Nota.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Busca um registro de notas pelo ID'
    Nota.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Nota não encontrada.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Cadastra um novo registro em notas'
    if (req.body.estudante_id === undefined || req.body.estudante_id === '' || req.body.disciplina_id === undefined || req.body.disciplina_id === '' || req.body.avaliacao === undefined || req.body.avaliacao === '' || req.body.valor === undefined || req.body.valor === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: estudante_id, disciplina_id, avaliacao, valor.' });
    }
    Nota.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Atualiza um registro existente em notas'
    Nota.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Nota não encontrada.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Remove um registro de notas pelo ID'
    Nota.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Nota não encontrada.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = notaController;
