const db = require('../database/db');

const NotaModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM notas', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM notas WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { estudante_id, disciplina_id, avaliacao, valor } = dados;
    const sql = `INSERT INTO notas (estudante_id, disciplina_id, avaliacao, valor) VALUES (?, ?, ?, ?)`;
    db.run(sql, [estudante_id, disciplina_id, avaliacao, valor], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { estudante_id, disciplina_id, avaliacao, valor } = dados;
    const sql = `UPDATE notas SET estudante_id = ?, disciplina_id = ?, avaliacao = ?, valor = ? WHERE id = ?`;
    db.run(sql, [estudante_id, disciplina_id, avaliacao, valor, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM notas WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = NotaModel;
