const db = require('../database/db');

const DisciplinaModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM disciplinas', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM disciplinas WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { nome, codigo, cargaHoraria, curso_id } = dados;
    const sql = `INSERT INTO disciplinas (nome, codigo, cargaHoraria, curso_id) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { nome, codigo, cargaHoraria, curso_id } = dados;
    const sql = `UPDATE disciplinas SET nome = ?, codigo = ?, cargaHoraria = ?, curso_id = ? WHERE id = ?`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM disciplinas WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = DisciplinaModel;
