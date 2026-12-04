const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API Escola - UNICET',
    description: 'Documentação da API Escola contendo todos os módulos obrigatórios e o módulo de Laboratórios',
    version: '1.0.0'
  },
  host: 'localhost:3000',
  schemes: ['http']
};

const outputFile = './src/swagger-output.json';
const endpointsFiles = ['./server.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);
