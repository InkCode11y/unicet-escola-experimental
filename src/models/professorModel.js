const db = require('../database/db');

const ProfessorModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM professores', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM professores WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { nome, especialidade, email, telefone } = dados;
    const sql = `INSERT INTO professores (nome, especialidade, email, telefone) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nome, especialidade, email, telefone ?? null], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { nome, especialidade, email, telefone } = dados;
    const sql = `UPDATE professores SET nome = ?, especialidade = ?, email = ?, telefone = ? WHERE id = ?`;
    db.run(sql, [nome, especialidade, email, telefone ?? null, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM professores WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = ProfessorModel;
