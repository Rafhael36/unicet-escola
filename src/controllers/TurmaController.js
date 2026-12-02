const db = require('../database/db');

class TurmaController {
   // #swagger.tags = ['Turma']
  // #swagger.summary = 'Lista todas as Turmas cadastradas'
  static listarTodos(req, res) {
    db.all("SELECT * FROM Turmas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Lista a turma por id'
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM Turmas WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Turma não encontrado." });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Salvar turmas cadastradas'
  static salvar(req, res) {
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;
    if (!codigoTurma || !semestre) {
      return res.status(400).json({ erro: "codigoTurma e semestre são obrigatórios." });
    }

    const sql = `INSERT INTO Turmas (codigoTurma, semestre, horario, disciplina_id, professor_id) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        codigoTurma,
        semestre,
        horario, 
        disciplina_id, 
        professor_id
      });
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Editar as turmas cadastradas'
  static editar(req, res) {
    const { id } = req.params;
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    const sql = `UPDATE Turmas SET codigoTurma = ?, semestre = ?, horario, disciplina_id, professor_id = ? WHERE id = ?`;
    db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Turma não encontrado." });
      return res.status(200).json({ id, codigoTurma, semestre, horario, disciplina_id, professor_id });
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Deletar as turmas cadastradas'
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM Turmas WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Turma não encontrado." });
      return res.status(200).json({ mensagem: "Turma removido com sucesso!" });
    });
  }
}
module.exports = TurmaController;