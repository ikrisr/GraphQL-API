const mongoose = require('mongoose');

const features = [
  'desempanador_trasero',
  'halogenos',
  'cierre_central',
  'bolsas_aire',
  'espejos_electricos',
  'aire_acondicionado',
  'aros_lujo',
  'dekra',
  'camara_retroceso'
];

const vehicleSchema = new mongoose.Schema({
  brand:{ 
    type: String,
    required: true, 
    trim: true 
  },
  model:{
    type: String, 
    required: true, 
    trim: true 
  },
  year:{ 
    type: Number, 
    required: true 
  },
  price:{ 
    type: Number, 
    required: true 
  },
  description:{
    type: String, 
    required: true, 
    trim: true 
  },
  transmission:{ 
    type: String, 
    enum: ['manual', 'automatica'], 
    required: true 
  },
  mileage:{
    type: Number, 
    required: true, 
    min: 0 
  },
  fuelType:{ 
    type: String, 
    enum: ['gasolina', 'diesel', 'electrico', 'hibrido'], 
    required: true 
  },
  location:{ 
    type: String, 
    required: true, 
    trim: true 
  },
  photos:[{ type: String, default: [] }],

  status: {
     type: String, 
     enum: ['disponible', 'vendido'], default: 'disponible' },
 
  owner:{
     type: mongoose.Schema.Types.ObjectId, 
     ref: 'User', required: true 
    },
    
  specs: {
    condition:       { type: String, enum: ['excelente', 'muy_bueno', 'bueno', 'regular'], default: 'bueno' },
    bodyType:        { type: String, enum: ['sedan', 'suv', 'camion', 'pickup', 'otro'] },
    passengers:      { type: Number, min: 1, max: 60 },
    doors:           { type: Number, min: 1, max: 10 },
    color:           { type: String, trim: true },
    drivetrain:      { type: String, enum: ['delantera', 'trasera', '4x4', 'awd'] },
    tradeInAccepted: { type: Boolean, default: false }
  },
  features: [{ type: String, enum: features }]
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
