const Vehicle = require('../../models/Vehicle');

const vehicleResolver = {
  Query: {
    // Lista de vehículos con filtros y paginación 
    vehicles: async (_, args) => {
      const {
        brand, model, status,
        minYear, maxYear,
        minPrice, maxPrice,
        page = 1, limit = 10
      } = args;

      const filter = {};
      if (brand)  filter.brand  = { $regex: brand,  $options: 'i' };
      if (model)  filter.model  = { $regex: model,  $options: 'i' };
      if (status) filter.status = status;

      if (minYear || maxYear) {
        filter.year = {};
        if (minYear) filter.year.$gte = minYear;
        if (maxYear) filter.year.$lte = maxYear;
      }
      if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = minPrice;
        if (maxPrice) filter.price.$lte = maxPrice;
      }

      const pageNum  = Math.max(page, 1);
      const limitNum = Math.min(Math.max(limit, 1), 50);
      const skip     = (pageNum - 1) * limitNum;

      const [total, results] = await Promise.all([
        Vehicle.countDocuments(filter),
        Vehicle.find(filter)
          .populate('owner', 'firstName lastName')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limitNum)
      ]);

      return {
        total,
        page:  pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
        results
      };
    },

    // Un vehículo por ID 
    vehicle: async (_, { id }) => {
      try {
        return await Vehicle.findById(id)
          .populate('owner', 'firstName lastName phone _id');
      } catch {
        return null;
      }
    },

    // Vehículos del usuario autenticado 
    myVehicles: async (_, args, context) => {
      if (!context.user) throw new Error('Authentication required');

      const {
        brand, model, status,
        minYear, maxYear,
        minPrice, maxPrice,
        page = 1, limit = 10
      } = args;

      const filter = { owner: context.user._id };
      if (brand)  filter.brand  = { $regex: brand,  $options: 'i' };
      if (model)  filter.model  = { $regex: model,  $options: 'i' };
      if (status) filter.status = status;

      if (minYear || maxYear) {
        filter.year = {};
        if (minYear) filter.year.$gte = minYear;
        if (maxYear) filter.year.$lte = maxYear;
      }
      if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = minPrice;
        if (maxPrice) filter.price.$lte = maxPrice;
      }

      const pageNum  = Math.max(page, 1);
      const limitNum = Math.min(Math.max(limit, 1), 50);
      const skip     = (pageNum - 1) * limitNum;

      const [total, results] = await Promise.all([
        Vehicle.countDocuments(filter),
        Vehicle.find(filter)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limitNum)
      ]);

      return {
        total,
        page:  pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
        results
      };
    }
  }
};

module.exports = vehicleResolver;
