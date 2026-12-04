const db = require('../database/db');

const CursoModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM cursos', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM cursos WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { nome, cargaHoraria, turno } = dados;
    const sql = `INSERT INTO cursos (nome, cargaHoraria, turno) VALUES (?, ?, ?)`;
    db.run(sql, [nome, cargaHoraria, turno], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { nome, cargaHoraria, turno } = dados;
    const sql = `UPDATE cursos SET nome = ?, cargaHoraria = ?, turno = ? WHERE id = ?`;
    db.run(sql, [nome, cargaHoraria, turno, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM cursos WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = CursoModel;
