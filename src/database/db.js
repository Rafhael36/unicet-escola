const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Cria ou abre o arquivo escola.db na raiz do projeto
const dbPath = path.resolve(__dirname, '../../escola.db');
const db = new sqlite3.Database(dbPath);

// Inicializa a tabela caso ela não exista
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS estudantes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      dataNascimento TEXT NOT NULL,
      telefone TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS cursos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      cargaHoraria INTEGER,
      turno TEXT
    )
  `);

 db.run(`
    CREATE TABLE IF NOT EXISTS disciplina (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      codigo INTEGER,
      cargaHoraria INTEGER,
      curso_id INTEGER,
      FOREIGN KEY (curso_id) REFERENCES cursos(id)
    )
  `);

 db.run(`
    CREATE TABLE IF NOT EXISTS matriculas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      estudante_id INTEGER NOT NULL,
      curso_id INTERGER NOT NULL,
      numeroMatricula TEXT NOT NULL UNIQUE,
      dataMatricula TEXT NOT NULL,
      status TEXT DEFAULT 'ATIVA',
      FOREIGN KEY (estudante_id) REFERENCES estudantes(id),
      FOREIGN KEY (curso_id) REFERENCES cursos(id)


    )
  `);
  
  db.run(`
    CREATE TABLE IF NOT EXISTS professores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      titulacao TEXT NOT NULL,
      telefone TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS notas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      matricula_id INTEGER NOT NULL,
      disciplina_id INTEGER NOT NULL,
      valor REAL NOT NULL,
      tipoAvaliacao TEXT NOT NULL,
      dataLancamento TEXT NOT NULL,
      FOREIGN KEY (matricula_id) REFERENCES matriculas(id),
      FOREIGN KEY (disciplina_id) REFERENCES disciplinas(id)
    )
  `);

   db.run(`
    CREATE TABLE IF NOT EXISTS turmas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      codigoTurma TEXT NOT NULL UNIQUE,
      semestre TEXT NOT NULL,
      horario TEXT NOT NULL,
      disciplina_id INTEGER NOT NULL,
      professor_id INTEGER NOT NULL,
      FOREIGN KEY (disciplina_id) REFERENCES disciplinas(id),
      FOREIGN KEY (professor_id) REFERENCES professores(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS frequencias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      matricula_id INTEGER NOT NULL,
      turma_id INTEGER NOT NULL,
      dataAula TEXT NOT NULL,
      presente INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (matricula_id) REFERENCES matriculas(id),
      FOREIGN KEY (turma_id) REFERENCES turmas(id)
    )
  `);
  
db.run(`
    CREATE TABLE IF NOT EXISTS projetos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      estudante_id INTEGER NOT NULL,
      dataMatricula TEXT NOT NULL,
      cargaHoraria INTEGER,
      curso_id INTEGER
    )
  `);



});

module.exports = db;
