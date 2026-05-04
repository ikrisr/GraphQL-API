# TicoAutos — GraphQL API

Servidor GraphQL de la plataforma TicoAutos. Expone consultas de lectura de vehículos e inbox usando Apollo Server. Comparte la misma base de datos MongoDB que el Backend REST.

---

## Requisitos

- Node.js v18 o superior
- MongoDB Atlas (compartido con el Backend REST)

---

## Instalación

bash
cd GraphQL-API
npm install


---

## Configuración

Crear un archivo .env en la raíz de la carpeta GraphQL-API:

env
DATABASE_URL=mongodb+srv://usuario:password@cluster.mongodb.net/TicoAutos
JWT_SECRET=ticoautoscr-secret-key
PORT=3001


---

## Iniciar el servidor

bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start


El servidor corre en http://localhost:3001.

---

## Estructura del proyecto


```text
GraphQL-API/
├── graphql/
│   ├── typeDefs.js                  # Definición de tipos y queries GraphQL
│   └── resolvers/
│       ├── indexResolvers.js        # Une todos los resolvers en un solo objeto
│       ├── vehicleResolver.js       # Consultas de vehículos
│       └── inboxResolver.js         # Consultas de preguntas y respuestas
├── models/
│   ├── User.js                      # Modelo de usuario
│   ├── Vehicle.js                   # Modelo de vehículo
│   ├── Question.js                  # Modelo de pregunta
│   └── Answer.js                    # Modelo de respuesta
├── middleware.js                    # Autenticación JWT por request
├── index.js                         # Entrada principal del servidor
├── .env                             # Variables de entorno (no subir al repo)
└── package.json
```


---

## Queries disponibles

| Query | Autenticacion | Descripcion |
|---|---|---|
| vehicles | No | Catalogo de vehiculos con filtros y paginacion |
| vehicle(id) | No | Detalle de un vehiculo por ID |
| myVehicles | Si (JWT) | Vehiculos publicados por el usuario autenticado |
| myQuestions | Si (JWT) | Preguntas hechas por el usuario como comprador |
| myVehicleQuestions | Si (JWT) | Preguntas recibidas en los vehiculos del usuario |
| questionsByVehicle(vehicleId) | Si (JWT) | Preguntas de un vehiculo especifico |

---

## Autenticacion

Las queries protegidas requieren enviar el token JWT en el header:


Authorization: Bearer <token>


El token se obtiene al iniciar sesion en el Backend REST (POST /api/users/login).

---

## Ejemplo de consulta

graphql
query {
  vehicles(brand: "Toyota", page: 1, limit: 10) {
    total
    pages
    results {
      _id
      brand
      model
      year
      price
      status
    }
  }
}


---

## Notas

- Este servidor es de *solo lectura* — todas las operaciones de escritura (crear, editar, eliminar) se hacen a traves del Backend REST en el puerto 3000.
- Comparte modelos y base de datos con el Backend REST.
- Para que el frontend funcione correctamente, ambos servidores deben estar corriendo al mismo tiempo.