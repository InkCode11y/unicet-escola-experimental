const db = require('../database/db');

const TurmaModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM turmas', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM turmas WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { codigo, semestre, turno, disciplina_id, professor_id } = dados;
    const sql = `INSERT INTO turmas (codigo, semestre, turno, disciplina_id, professor_id) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [codigo, semestre, turno, disciplina_id, professor_id], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { codigo, semestre, turno, disciplina_id, professor_id } = dados;
    const sql = `UPDATE turmas SET codigo = ?, semestre = ?, turno = ?, disciplina_id = ?, professor_id = ? WHERE id = ?`;
    db.run(sql, [codigo, semestre, turno, disciplina_id, professor_id, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM turmas WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = TurmaModel;
