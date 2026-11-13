const db = require('../database/db');

class DisciplinaController {
  // #swagger.tags = ['Disciplina']
  // #swagger.summary = 'Lista de todas as disciplinas cadastradas'
  static listarTodos(req, res) {
    db.all("SELECT * FROM disciplina", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['Disciplina']
  // #swagger.summary = 'Lista de id todas as disciplinas cadastradas'
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM disciplina WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Disciplina não encontrado." });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['Disciplina']
  // #swagger.summary = 'Salvar a lista de todas as disciplinas cadastradas'
  static salvar(req, res) {
    const { nome, codigo, cargaHoraria, curso_id } = req.body;
    if (!nome || !codigo) {
      return res.status(400).json({ erro: "Nome e codigo são obrigatórios." });
    }

    const sql = `INSERT INTO disciplina (nome, codigo, cargaHoraria, curso_id) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome,
        codigo,
        cargaHoraria,
        curso_id
      });
    });
  }

  // #swagger.tags = ['Disciplina']
  // #swagger.summary = 'Editar a lista de todas as disciplinas cadastradas'
  static editar(req, res) {
    const { id } = req.params;
    const { nome, codigo, cargaHoraria, curso_id } = req.body;

    const sql = `UPDATE disciplina SET nome = ?, codigo = ?, cargaHoraria = ? WHERE id = ?`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrado." });
      return res.status(200).json({ id, nome, codigo, cargaHoraria, curso_id});
    });
  }

  // #swagger.tags = ['Disciplina']
  // #swagger.summary = 'Deletar a lista de todas as disciplinas cadastradas'
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM disciplina WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrado." });
      return res.status(200).json({ mensagem: "Disciplina removido com sucesso!" });
    });
  }
}
module.exports = DisciplinaController;
