const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/docs/swagger-output.json');

const express = require('express');
const EstudanteRoutes = require('./src/routes/EstudanteRoutes');
const cursoRoutes = require('./src/routes/cursoRoutes');
const disciplinaRoutes = require('./src/routes/disciplinaRoutes');
const matriculasRoutes = require('./src/routes/matriculasRoutes');
const professorRoutes = require('./src/routes/professorRoutes');
const notaRoutes = require('./src/routes/notaRoutes');
const turmaRoutes = require('./src/routes/turmaRoutes');
const frequenciaRoutes = require('./src/routes/frequenciaRoutes');
const projetosRoutes = require('./src/routes/projetosRoutes');

const app = express();
const PORT = 3000;

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(express.json ());

// Registra as rotas de aplicação
app.use('/estudantes', EstudanteRoutes);
app.use('/cursos', cursoRoutes);
app.use('/disciplina', disciplinaRoutes);
app.use('/matriculas', matriculasRoutes);
app.use('/professores', professorRoutes);
app.use('/notas', notaRoutes);
app.use('/turmas', turmaRoutes);
app.use('/frequencias', frequenciaRoutes);
app.use('/projetos', projetosRoutes);

app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


