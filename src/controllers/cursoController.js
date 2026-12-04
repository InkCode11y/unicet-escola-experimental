const Curso = require('../models/cursoModel');

const cursoController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Lista todos os registros de cursos'
    Curso.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Busca um registro de cursos pelo ID'
    Curso.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Curso não encontrado.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Cadastra um novo registro em cursos'
    if (req.body.nome === undefined || req.body.nome === '' || req.body.cargaHoraria === undefined || req.body.cargaHoraria === '' || req.body.turno === undefined || req.body.turno === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: nome, cargaHoraria, turno.' });
    }
    Curso.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Atualiza um registro existente em cursos'
    Curso.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Curso não encontrado.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Remove um registro de cursos pelo ID'
    Curso.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Curso não encontrado.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = cursoController;
