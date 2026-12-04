const db = require('../database/db');

class ProjetosController {
   
  static listarTodos(req, res) {
    // #swagger.tags = ['Projetos']
    // #swagger.summary = 'Lista todos os projetos cadastrados'
    db.all("SELECT * FROM projetos", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  
  static listarPorId(req, res) {
    // #swagger.tags = ['Projetos']
    // #swagger.summary = 'Lista os projetos por id'
    const { id } = req.params;
    db.get("SELECT * FROM projetos WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Projetos não encontrado." });
      return res.status(200).json(row);
    });
  }

  
  static salvar(req, res) {
    // #swagger.tags = ['Projetos']
    // #swagger.summary = 'Salvar projetos cadastrados'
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

  
  static editar(req, res) {
    // #swagger.tags = ['Projetos']
    // #swagger.summary = 'Editar os projetos cadastrados'
    const { id } = req.params;
    const { nome, estudante_id, dataMatricula, cargaHoraria, curso_id } = req.body;

    const sql = `UPDATE projetos SET nome = ?, estudante_id = ?, dataMatricula, cargaHoraria, curso_id = ? WHERE id = ?`;
    db.run(sql, [nome, estudante_id, dataMatricula, cargaHoraria, curso_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Projetos não encontrado." });
      return res.status(200).json({ id, nome, estudante_id, dataMatricula, cargaHoraria, curso_id });
    });
  }


  static deletar(req, res) {
      // #swagger.tags = ['Projetos']
      // #swagger.summary = 'Deletar os projetos cadastrados'
    const { id } = req.params;
    db.run("DELETE FROM projetos WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Projetos não encontrado." });
      return res.status(200).json({ mensagem: "Projetos removido com sucesso!" });
    });
  }
}
module.exports = ProjetosController;
