const db = require('../database/db');

class FrequenciaController {
   
  static listarTodos(req, res) {
    // #swagger.tags = ['Frequencia']
    // #swagger.summary = 'Lista todas as frequencias cadastradas'
    db.all("SELECT * FROM Frequencias", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  
  static listarPorId(req, res) {
    // #swagger.tags = ['Frequencia']
    // #swagger.summary = 'Lista a frequencia por id'
    const { id } = req.params;
    db.get("SELECT * FROM Frequencias WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Frequencia não encontrado." });
      return res.status(200).json(row);
    });
  }

  
  static salvar(req, res) {
    // #swagger.tags = ['Frequencia']
    // #swagger.summary = 'Salvar frequencias cadastradas'
    const { matricula_id, turma_id, dataAula, presente } = req.body;
    if (!matricula_id || !turma_id) {
      return res.status(400).json({ erro: "Nome e turma_id são obrigatórios." });
    }

    const sql = `INSERT INTO Frequencias (matricula_id, turma_id, dataAula, presente) VALUES (?, ?, ?, ?)`;
    db.run(sql, [matricula_id, turma_id, dataAula, presente], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        matricula_id,
        turma_id,
        dataAula, 
        presente
      });
    });
  }

  
  static editar(req, res) {
    // #swagger.tags = ['Frequencia']
    // #swagger.summary = 'Editar as Frequencias cadastradas'
    const { id } = req.params;
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    const sql = `UPDATE Frequencias SET matricula_id = ?, turma_id = ?, dataAula, presente = ? WHERE id = ?`;
    db.run(sql, [matricula_id, turma_id, dataAula, presente, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Frequencia não encontrado." });
      return res.status(200).json({ id, matricula_id, turma_id, dataAula, presente });
    });
  }

  
  static deletar(req, res) {
    // #swagger.tags = ['Frequencia']
    // #swagger.summary = 'Deletar as frequencias cadastradas'
    const { id } = req.params;
    db.run("DELETE FROM Frequencias WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Frequencia não encontrado." });
      return res.status(200).json({ mensagem: "Frequencia removido com sucesso!" });
    });
  }
}
module.exports = FrequenciaController;