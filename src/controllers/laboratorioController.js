const Laboratorio = require('../models/laboratorioModel');

const laboratorioController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Laboratorios']
    // #swagger.summary = 'Lista todos os registros de laboratorios'
    Laboratorio.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Laboratorios']
    // #swagger.summary = 'Busca um registro de laboratorios pelo ID'
    Laboratorio.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Laboratório não encontrado.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Laboratorios']
    // #swagger.summary = 'Cadastra um novo registro em laboratorios'
    if (req.body.nome === undefined || req.body.nome === '' || req.body.bloco === undefined || req.body.bloco === '' || req.body.capacidade === undefined || req.body.capacidade === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: nome, bloco, capacidade.' });
    }
    Laboratorio.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Laboratorios']
    // #swagger.summary = 'Atualiza um registro existente em laboratorios'
    Laboratorio.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Laboratório não encontrado.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Laboratorios']
    // #swagger.summary = 'Remove um registro de laboratorios pelo ID'
    Laboratorio.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Laboratório não encontrado.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = laboratorioController;
