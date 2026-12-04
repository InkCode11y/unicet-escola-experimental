const db = require('../database/db');

const FrequenciaModel = {
  listarTodos(callback) {
    db.all('SELECT * FROM frequencias', [], callback);
  },

  listarPorId(id, callback) {
    db.get('SELECT * FROM frequencias WHERE id = ?', [id], callback);
  },

  salvar(dados, callback) {
    const { estudante_id, turma_id, dataAula, presente } = dados;
    const sql = `INSERT INTO frequencias (estudante_id, turma_id, dataAula, presente) VALUES (?, ?, ?, ?)`;
    db.run(sql, [estudante_id, turma_id, dataAula, presente ?? 1], function (err) {
      callback(err, { id: this ? this.lastID : undefined, ...dados });
    });
  },

  editar(id, dados, callback) {
    const { estudante_id, turma_id, dataAula, presente } = dados;
    const sql = `UPDATE frequencias SET estudante_id = ?, turma_id = ?, dataAula = ?, presente = ? WHERE id = ?`;
    db.run(sql, [estudante_id, turma_id, dataAula, presente ?? 1, id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  },

  deletar(id, callback) {
    db.run('DELETE FROM frequencias WHERE id = ?', [id], function (err) {
      callback(err, { changes: this ? this.changes : 0 });
    });
  }
};

module.exports = FrequenciaModel;
