const db = require('../database/db');

class CursoController {
   // #swagger.tags = ['Curso']
  // #swagger.summary = 'Lista todos os cursos cadastrados'
  static listarTodos(req, res) {
    db.all("SELECT * FROM cursos", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['Curso']
  // #swagger.summary = 'Lista o curso por id'
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM cursos WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Curso não encontrado." });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['Curso']
  // #swagger.summary = 'Salvar cursos cadastrados'
  static salvar(req, res) {
    const { nome, cargaHoraria, turno } = req.body;
    if (!nome || !cargaHoraria) {
      return res.status(400).json({ erro: "Nome e cargaHoraria são obrigatórios." });
    }

    const sql = `INSERT INTO cursos (nome, cargaHoraria, turno) VALUES (?, ?, ?)`;
    db.run(sql, [nome, cargaHoraria, turno], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome,
        cargaHoraria,
        turno
      });
    });
  }

  // #swagger.tags = ['Curso']
  // #swagger.summary = 'Editar os cursos cadastrados'
  static editar(req, res) {
    const { id } = req.params;
    const { nome, cargaHoraria, turno } = req.body;

    const sql = `UPDATE cursos SET nome = ?, cargaHoraria = ?, turno = ? WHERE id = ?`;
    db.run(sql, [nome, cargaHoraria, turno, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Curso não encontrado." });
      return res.status(200).json({ id, nome, cargaHoraria, turno });
    });
  }

  // #swagger.tags = ['Curso']
  // #swagger.summary = 'Deletar os cursos cadastrados'
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM cursos WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Curso não encontrado." });
      return res.status(200).json({ mensagem: "Curso removido com sucesso!" });
    });
  }
}
module.exports = CursoController;
