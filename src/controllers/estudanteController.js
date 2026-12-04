const Estudante = require('../models/estudanteModel');

const estudanteController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Lista todos os registros de estudantes'
    Estudante.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Busca um registro de estudantes pelo ID'
    Estudante.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Estudante não encontrado.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Cadastra um novo registro em estudantes'
    if (req.body.nome === undefined || req.body.nome === '' || req.body.dataNascimento === undefined || req.body.dataNascimento === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: nome, dataNascimento.' });
    }
    Estudante.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Atualiza um registro existente em estudantes'
    Estudante.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Estudante não encontrado.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Remove um registro de estudantes pelo ID'
    Estudante.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Estudante não encontrado.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = estudanteController;
