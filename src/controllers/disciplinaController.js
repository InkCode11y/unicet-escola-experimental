const Disciplina = require('../models/disciplinaModel');

const disciplinaController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Lista todos os registros de disciplinas'
    Disciplina.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Busca um registro de disciplinas pelo ID'
    Disciplina.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Disciplina não encontrada.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Cadastra um novo registro em disciplinas'
    if (req.body.nome === undefined || req.body.nome === '' || req.body.codigo === undefined || req.body.codigo === '' || req.body.cargaHoraria === undefined || req.body.cargaHoraria === '' || req.body.curso_id === undefined || req.body.curso_id === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: nome, codigo, cargaHoraria, curso_id.' });
    }
    Disciplina.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Atualiza um registro existente em disciplinas'
    Disciplina.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Disciplina não encontrada.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Remove um registro de disciplinas pelo ID'
    Disciplina.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Disciplina não encontrada.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = disciplinaController;
