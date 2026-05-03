const vehicleResolver = require('./vehicleResolver');
const inboxResolver   = require('./inboxResolver');

// Combina los resolvers de cada módulo en un solo objeto para Apollo Server
const resolvers = {
  Query: {
    ...vehicleResolver.Query,
    ...inboxResolver.Query
  },
  ...( inboxResolver.Question ? { Question: inboxResolver.Question } : {} )
};

module.exports = resolvers;