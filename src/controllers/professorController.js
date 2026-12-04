const Professor = require('../models/professorModel');

const professorController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Professores']
    // #swagger.summary = 'Lista todos os registros de professores'
    Professor.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Professores']
    // #swagger.summary = 'Busca um registro de professores pelo ID'
    Professor.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Professor não encontrado.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Professores']
    // #swagger.summary = 'Cadastra um novo registro em professores'
    if (req.body.nome === undefined || req.body.nome === '' || req.body.especialidade === undefined || req.body.especialidade === '' || req.body.email === undefined || req.body.email === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: nome, especialidade, email.' });
    }
    Professor.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Professores']
    // #swagger.summary = 'Atualiza um registro existente em professores'
    Professor.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Professor não encontrado.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Professores']
    // #swagger.summary = 'Remove um registro de professores pelo ID'
    Professor.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Professor não encontrado.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = professorController;
