const db = require('../database/db');

const LaboratorioModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM laboratorios', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM laboratorios WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { nome, bloco, capacidade, recursos, status } = dados;
    const sql = `INSERT INTO laboratorios (nome, bloco, capacidade, recursos, status) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [nome, bloco, capacidade, recursos ?? null, status ?? 'DISPONIVEL'], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { nome, bloco, capacidade, recursos, status } = dados;
    const sql = `UPDATE laboratorios SET nome = ?, bloco = ?, capacidade = ?, recursos = ?, status = ? WHERE id = ?`;
    db.run(sql, [nome, bloco, capacidade, recursos ?? null, status ?? 'DISPONIVEL', id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM laboratorios WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = LaboratorioModel;
