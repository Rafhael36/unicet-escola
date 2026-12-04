const db = require('../database/db');

class MatriculasController {
  
  static listarTodos(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Lista todas as matriculas cadastradas'
    db.all("SELECT * FROM matriculas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  
  static listarPorId(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Lista por id de todas as matriculas cadastradas'
    const { id } = req.params;
    db.get("SELECT * FROM matriculas WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Matriculas não encontrado." });
      return res.status(200).json(row);
    });
  }

  
  static salvar(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Salvar a lista de todas as matriculas cadastradas'
    const { estudante_id, curso_id, numeroMatricula, dataMatricula, status} = req.body;
    if (!estudante_id || !curso_id) {
      return res.status(400).json({ erro: "estudante_id e curso_id são obrigatórios." });
    }

    const sql = `INSERT INTO matriculas (estudante_id, curso_id, numeroMatricula, dataMatricula, status) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [estudante_id, curso_id, numeroMatricula, dataMatricula, status], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        estudante_id,
        curso_id,
        numeroMatricula,
        dataMatricula,
        status
      });
    });
  }

  
  static editar(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Editar a lista de todas as matriculas cadastradas'
    const { id } = req.params;
    const { estudante_id, curso_id, numeroMatricula, dataMatricula, status} = req.body;

    const sql = `UPDATE matriculas SET estudante_id = ?, curso_id = ?, numeroMatricula = ? WHERE id = ?`;
    db.run(sql, [estudante_id, curso_id, numeroMatricula, id, dataMatricula, status], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Matriculas não encontrado." });
      return res.status(200).json({ id, estudante_id, curso_id, numeroMatricula });
    });
  }

  
  static deletar(req, res) {
    // #swagger.tags = ['Matriculas']
    // #swagger.summary = 'Deletar a lista de todas as matriculas cadastradas'
    const { id } = req.params;
    db.run("DELETE FROM matriculas WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Matriculas não encontrado." });
      return res.status(200).json({ mensagem: "Matriculas removido com sucesso!" });
    });
  }
}
module.exports = MatriculasController;
