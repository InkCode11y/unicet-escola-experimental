const express = require('express');
const fs = require('fs');
const path = require('path');
const swaggerUi = require('swagger-ui-express');

const estudanteRoutes = require('./src/routes/estudanteRoutes');
const cursoRoutes = require('./src/routes/cursoRoutes');
const disciplinaRoutes = require('./src/routes/disciplinaRoutes');
const matriculaRoutes = require('./src/routes/matriculaRoutes');
const professorRoutes = require('./src/routes/professorRoutes');
const turmaRoutes = require('./src/routes/turmaRoutes');
const notaRoutes = require('./src/routes/notaRoutes');
const frequenciaRoutes = require('./src/routes/frequenciaRoutes');
const laboratorioRoutes = require('./src/routes/laboratorioRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Documentação Swagger (gerada após executar npm run swagger)
const swaggerFilePath = path.join(__dirname, 'src', 'swagger-output.json');
if (fs.existsSync(swaggerFilePath)) {
  const swaggerFile = require('./src/swagger-output.json');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));
}

// Registro dos 8 módulos obrigatórios + 1 módulo inédito
app.use('/estudantes', estudanteRoutes);
app.use('/cursos', cursoRoutes);
app.use('/disciplinas', disciplinaRoutes);
app.use('/matriculas', matriculaRoutes);
app.use('/professores', professorRoutes);
app.use('/turmas', turmaRoutes);
app.use('/notas', notaRoutes);
app.use('/frequencias', frequenciaRoutes);
app.use('/laboratorios', laboratorioRoutes);

app.get('/', (req, res) => {
  res.send('API Escola online e em funcionamento.');
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
