import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Ludoteca',
      version: '1.0.0',
      description: 'Documentación de la API de una ludoteca',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },

  apis: [ './src/config/docs/*.ts' ],
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
