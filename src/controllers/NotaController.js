const db = require('../database/db');

class NotaController {
   
  static listarTodos(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Lista todas as notas cadastradas'
    db.all("SELECT * FROM notas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

   
  static listarPorId(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Lista por id de todas as notas cadastradas'
    const { id } = req.params;
    db.get("SELECT * FROM notas WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Nota não encontrado." });
      return res.status(200).json(row);
    });
  }

   
  static salvar(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Salvar a lista de todas as notas cadastradas'
    const { matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento } = req.body;
    if (!matricula_id || !disciplina_id) {
      return res.status(400).json({ erro: "Nome e disciplina_id são obrigatórios." });
    }

    const sql = `INSERT INTO notas (matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        matricula_id,
        disciplina_id,
        valor, 
        tipoAvaliacao, 
        dataLancamento
      });
    });
  }

   
  static editar(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Editar a lista de todas as notas cadastradas'
    const { id } = req.params;
    const { matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento } = req.body;

    const sql = `UPDATE notas SET matricula_id = ?, disciplina_id = ?, valor = ?, tipoAvaliacao = ?, dataLancamento = ?, WHERE id = ?`;
    db.run(sql, [matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Nota não encontrado." });
      return res.status(200).json({ id, matricula_id, disciplina_id, valor, tipoAvaliacao, dataLancamento });
    });
  }

   
  static deletar(req, res) {
    // #swagger.tags = ['Notas']
    // #swagger.summary = 'Deletar a lista de todas as notas cadastradas'
    const { id } = req.params;
    db.run("DELETE FROM notas WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Nota não encontrado." });
      return res.status(200).json({ mensagem: "Nota removido com sucesso!" });
    });
  }
}
module.exports = NotaController;
