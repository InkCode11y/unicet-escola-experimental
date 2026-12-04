const Frequencia = require('../models/frequenciaModel');

const frequenciaController = {
  listarTodos(req, res) {
    // #swagger.tags = ['Frequencias']
    // #swagger.summary = 'Lista todos os registros de frequencias'
    Frequencia.listarTodos((err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  listarPorId(req, res) {
    // #swagger.tags = ['Frequencias']
    // #swagger.summary = 'Busca um registro de frequencias pelo ID'
    Frequencia.listarPorId(req.params.id, (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
      res.json(row);
    });
  },

  salvar(req, res) {
    // #swagger.tags = ['Frequencias']
    // #swagger.summary = 'Cadastra um novo registro em frequencias'
    if (req.body.estudante_id === undefined || req.body.estudante_id === '' || req.body.turma_id === undefined || req.body.turma_id === '' || req.body.dataAula === undefined || req.body.dataAula === '') {
      return res.status(400).json({ mensagem: 'Campos obrigatórios: estudante_id, turma_id, dataAula.' });
    }
    Frequencia.salvar(req.body, (err, criado) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json(criado);
    });
  },

  editar(req, res) {
    // #swagger.tags = ['Frequencias']
    // #swagger.summary = 'Atualiza um registro existente em frequencias'
    Frequencia.editar(req.params.id, req.body, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
      }
      res.json({ mensagem: 'Registro atualizado com sucesso.' });
    });
  },

  deletar(req, res) {
    // #swagger.tags = ['Frequencias']
    // #swagger.summary = 'Remove um registro de frequencias pelo ID'
    Frequencia.deletar(req.params.id, (err, resultado) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (resultado.changes === 0) {
        return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
      }
      res.json({ mensagem: 'Registro removido com sucesso.' });
    });
  }
};

module.exports = frequenciaController;
