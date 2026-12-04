const db = require('../database/db');

const MatriculaModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM matriculas', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM matriculas WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { estudante_id, curso_id, numeroMatricula, dataMatricula, status } = dados;
    const sql = `INSERT INTO matriculas (estudante_id, curso_id, numeroMatricula, dataMatricula, status) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [estudante_id, curso_id, numeroMatricula, dataMatricula, status ?? 'ATIVA'], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { estudante_id, curso_id, numeroMatricula, dataMatricula, status } = dados;
    const sql = `UPDATE matriculas SET estudante_id = ?, curso_id = ?, numeroMatricula = ?, dataMatricula = ?, status = ? WHERE id = ?`;
    db.run(sql, [estudante_id, curso_id, numeroMatricula, dataMatricula, status ?? 'ATIVA', id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM matriculas WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = MatriculaModel;
