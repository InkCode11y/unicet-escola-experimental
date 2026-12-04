const db = require('../database/db');

const EstudanteModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM estudantes', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM estudantes WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { nome, dataNascimento, telefone } = dados;
    const sql = `INSERT INTO estudantes (nome, dataNascimento, telefone) VALUES (?, ?, ?)`;
    db.run(sql, [nome, dataNascimento, telefone ?? null], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { nome, dataNascimento, telefone } = dados;
    const sql = `UPDATE estudantes SET nome = ?, dataNascimento = ?, telefone = ? WHERE id = ?`;
    db.run(sql, [nome, dataNascimento, telefone ?? null, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM estudantes WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = EstudanteModel;
