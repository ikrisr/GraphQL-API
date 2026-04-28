const typeDefs = `#graphql

  type User {
    _id: ID!
    firstName: String
    lastName: String
    username: String
    phone: String
  }

  type VehicleSpecs {
    condition: String
    bodyType: String
    passengers: Int
    doors: Int
    color: String
    drivetrain: String
    tradeInAccepted: Boolean
  }

  type Vehicle {
    _id: ID!
    brand: String!
    model: String!
    year: Int!
    price: Float!
    description: String!
    transmission: String!
    mileage: Int!
    fuelType: String!
    location: String!
    photos: [String]
    status: String!
    owner: User
    specs: VehicleSpecs
    features: [String]
    createdAt: String
    updatedAt: String
  }

  type VehicleList {
    total: Int!
    page: Int!
    limit: Int!
    pages: Int!
    results: [Vehicle!]!
  }

  type Answer {
    _id: ID!
    text: String!
    user: User
    createdAt: String
    updatedAt: String
  }

  type Question {
    _id: ID!
    text: String!
    isAnswered: Boolean!
    user: User
    vehicle: Vehicle
    answer: Answer
    createdAt: String
    updatedAt: String
  }

  type Query {
    "Listar vehiculos con filtros y paginacion - publico"
    vehicles(
      brand:    String
      model:    String
      status:   String
      minYear:  Int
      maxYear:  Int
      minPrice: Float
      maxPrice: Float
      page:     Int
      limit:    Int
    ): VehicleList!

    "Obtener un vehiculo por ID con su dueno - publico"
    vehicle(id: ID!): Vehicle

    "Vehiculos del usuario autenticado - requiere JWT"
    myVehicles(
      brand:    String
      model:    String
      status:   String
      minYear:  Int
      maxYear:  Int
      minPrice: Float
      maxPrice: Float
      page:     Int
      limit:    Int
    ): VehicleList!

    "Preguntas que yo hice como comprador - requiere JWT"
    myQuestions: [Question!]!

    "Preguntas recibidas en todos mis vehiculos como propietario - requiere JWT"
    myVehicleQuestions: [Question!]!

    "Preguntas de un vehiculo: dueno ve todas, comprador solo las suyas - requiere JWT"
    questionsByVehicle(vehicleId: ID!): [Question!]!
  }
`;

module.exports = typeDefs;
