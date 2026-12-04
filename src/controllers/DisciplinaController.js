const db = require('../database/db');

class DisciplinaController {
  
  static listarTodos(req, res) {
    // #swagger.tags = ['Disciplina']
    // #swagger.summary = 'Lista de todas as disciplinas cadastradas'
    db.all("SELECT * FROM disciplina", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  
  static listarPorId(req, res) {
    // #swagger.tags = ['Disciplina']
    // #swagger.summary = 'Lista de id todas as disciplinas cadastradas'
    const { id } = req.params;
    db.get("SELECT * FROM disciplina WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Disciplina não encontrado." });
      return res.status(200).json(row);
    });
  }

  
  static salvar(req, res) {
    // #swagger.tags = ['Disciplina']
    // #swagger.summary = 'Salvar a lista de todas as disciplinas cadastradas'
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

  
  static editar(req, res) {
    // #swagger.tags = ['Disciplina']
    // #swagger.summary = 'Editar a lista de todas as disciplinas cadastradas'
    const { id } = req.params;
    const { nome, codigo, cargaHoraria, curso_id } = req.body;

    const sql = `UPDATE disciplina SET nome = ?, codigo = ?, cargaHoraria = ? WHERE id = ?`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrado." });
      return res.status(200).json({ id, nome, codigo, cargaHoraria, curso_id});
    });
  }

  
  static deletar(req, res) {
    // #swagger.tags = ['Disciplina']
    // #swagger.summary = 'Deletar a lista de todas as disciplinas cadastradas'
    const { id } = req.params;
    db.run("DELETE FROM disciplina WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrado." });
      return res.status(200).json({ mensagem: "Disciplina removido com sucesso!" });
    });
  }
}
module.exports = DisciplinaController;
