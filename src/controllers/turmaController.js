const Turma = require('../models/turmaModel');

const turmaController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Lista todos os registros de turmas'
    Turma.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Busca um registro de turmas pelo ID'
    Turma.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Turma não encontrada.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Cadastra um novo registro em turmas'
    if (req.body.codigo === undefined || req.body.codigo === '' || req.body.semestre === undefined || req.body.semestre === '' || req.body.turno === undefined || req.body.turno === '' || req.body.disciplina_id === undefined || req.body.disciplina_id === '' || req.body.professor_id === undefined || req.body.professor_id === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: codigo, semestre, turno, disciplina_id, professor_id.' });
    }
    Turma.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Atualiza um registro existente em turmas'
    Turma.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Turma não encontrada.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Remove um registro de turmas pelo ID'
    Turma.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Turma não encontrada.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = turmaController;
