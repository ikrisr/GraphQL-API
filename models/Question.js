const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  text:       { type: String, required: true, trim: true },
  vehicle:    { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User',    required: true },
  isAnswered: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);
