const mongoose = require('mongoose');
const Question = require('../../models/Question');
const Answer   = require('../../models/Answer');
const Vehicle  = require('../../models/Vehicle');

const inboxResolver = {
  Query: {
    //  preguntas que yo hice como comprador
    myQuestions: async (_, __, context) => {
      if (!context.user) throw new Error('Authentication required');

      return Question.find({ user: context.user._id })
        .populate('user', 'username firstName lastName')
        .populate({
          path: 'vehicle',
          select: 'brand model year price photos status owner',
          populate: { path: 'owner', select: 'username firstName lastName' }
        })
        .sort({ createdAt: 1 });
    },

    // Preguntas recibidas en TODOS mis vehículos (inbox)
    myVehicleQuestions: async (_, __, context) => {
      if (!context.user) throw new Error('Authentication required');

      const myVehicles = await Vehicle.find({ owner: context.user._id }).select('_id brand model year price photos status owner');
      const vehicleIds = myVehicles.map(v => v._id);

      return Question.find({ vehicle: { $in: vehicleIds } })
        .populate('user', 'username firstName lastName')
        .populate({
          path: 'vehicle',
          select: 'brand model year price photos status owner',
          populate: { path: 'owner', select: 'username firstName lastName' }
        })
        .sort({ createdAt: 1 });
    },

    // Preguntas de un vehículo 
    // El dueño ve todas; el comprador solo las suyas
    questionsByVehicle: async (_, { vehicleId }, context) => {
      if (!context.user) throw new Error('Authentication required');

      if (!mongoose.Types.ObjectId.isValid(vehicleId)) {
        throw new Error('ID de vehículo inválido');
      }

      const vehicle = await Vehicle.findById(vehicleId)
        .populate('owner', '_id username firstName lastName');

      if (!vehicle) throw new Error('Vehículo no encontrado');

      const isOwner = vehicle.owner?._id?.toString() === context.user._id.toString();

      return Question.find(
        isOwner
          ? { vehicle: vehicleId }
          : { vehicle: vehicleId, user: context.user._id }
      )
        .populate('user', 'username firstName lastName')
        .sort({ createdAt: 1 });
    }
  },

  // Carga la respuesta de cada pregunta
  // Solo se ejecuta si el cliente pide el campo "answer" en la query
  Question: {
    answer: async (question) => {
      return Answer.findOne({ question: question._id })
        .populate('user', 'username firstName lastName')
        .sort({ createdAt: 1 });
    }
  }
};

module.exports = inboxResolver;
