const Matricula = require('../models/matriculaModel');

const matriculaController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Lista todos os registros de matriculas'
    Matricula.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Busca um registro de matriculas pelo ID'
    Matricula.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Matrícula não encontrada.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Cadastra um novo registro em matriculas'
    if (req.body.estudante_id === undefined || req.body.estudante_id === '' || req.body.curso_id === undefined || req.body.curso_id === '' || req.body.numeroMatricula === undefined || req.body.numeroMatricula === '' || req.body.dataMatricula === undefined || req.body.dataMatricula === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: estudante_id, curso_id, numeroMatricula, dataMatricula.' });
    }
    Matricula.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Atualiza um registro existente em matriculas'
    Matricula.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Matrícula não encontrada.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Remove um registro de matriculas pelo ID'
    Matricula.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Matrícula não encontrada.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = matriculaController;
