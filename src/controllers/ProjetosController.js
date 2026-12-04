const db = require('../database/db');

class ProjetosController {
   // #swagger.tags = ['Projetos']
  // #swagger.summary = 'Lista todos os projetos cadastrados'
  static listarTodos(req, res) {
    db.all("SELECT * FROM projetos", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['Projetos']
  // #swagger.summary = 'Lista os projetos por id'
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM projetos WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Projetos não encontrado." });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['Projetos']
  // #swagger.summary = 'Salvar projetos cadastrados'
  static salvar(req, res) {
    const { nome, estudante_id, dataMatricula, cargaHoraria, curso_id} = req.body;
    if (!nome || !estudante_id) {
      return res.status(400).json({ erro: "Nome e estudante_id são obrigatórios." });
    }

    const sql = `INSERT INTO projetos (nome, estudante_id, dataMatricula, cargaHoraria, curso_id) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [nome, estudante_id, dataMatricula, cargaHoraria, curso_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome,
        estudante_id,
        dataMatricula, 
        cargaHoraria, 
        curso_id
      });
    });
  }

  // #swagger.tags = ['Projetos']
  // #swagger.summary = 'Editar os projetos cadastrados'
  static editar(req, res) {
    const { id } = req.params;
    const { nome, estudante_id, dataMatricula, cargaHoraria, curso_id } = req.body;

    const sql = `UPDATE projetos SET nome = ?, estudante_id = ?, dataMatricula, cargaHoraria, curso_id = ? WHERE id = ?`;
    db.run(sql, [nome, estudante_id, dataMatricula, cargaHoraria, curso_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Projetos não encontrado." });
      return res.status(200).json({ id, nome, estudante_id, dataMatricula, cargaHoraria, curso_id });
    });
  }

  // #swagger.tags = ['Projetos']
  // #swagger.summary = 'Deletar os projetos cadastrados'
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM projetos WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Projetos não encontrado." });
      return res.status(200).json({ mensagem: "Projetos removido com sucesso!" });
    });
  }
}
module.exports = ProjetosController;
