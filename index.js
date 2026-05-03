require('dotenv').config();
const { ApolloServer } = require('@apollo/server');

//levanta un servidor HTTP propio sin necesitar Express
const { startStandaloneServer } = require('@apollo/server/standalone');
const mongoose = require('mongoose');
const typeDefs  = require('./graphql/typeDefs');

//contiene la lógica que ejecuta cada query
const resolvers = require('./graphql/resolvers/resolvers');nom 

//se ejecuta en cada request para leer el JWT y dejar el usuario disponible
const { buildContext } = require('./middleware');
const server = new ApolloServer({ typeDefs, resolvers });

async function start() {
  // Conectar a la misma MongoDB que usa el REST API
  await mongoose.connect(process.env.DATABASE_URL);
  console.log('MongoDB conectado');

  // Levanta el servidor HTTP en el puerto 
  //en cada request, buildContext lee el header Authorization y retorna { user }
  const { url } = await startStandaloneServer(server, {
    context: buildContext,
    listen: { port: Number(process.env.PORT) || 3001 }
  });

  console.log("Server Started at port ${url}");
}

start().catch((err) => {
  console.error('Error al iniciar el servidor GraphQL:', err);
  process.exit(1);
});
