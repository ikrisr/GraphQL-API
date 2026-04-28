const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true 
  },

  email: { 
    type: String,
    required: true, 
    unique: true, 
    trim: true, 
    lowercase: true 
  },

  password: {
    type: String,
    minlength: 6,
    select: false,
    required: function () { return this.authProvider === 'local'; }
  },
  firstName: { 
    type: String, 
    required: true, 
    trim: true, 
    maxlength: 60 
  },
  lastName:  { 
    type: String, 
    required: true, 
    trim: true, 
    maxlength: 80 
  },

  birthDate: {
     type: Date, 
     required: true 
    },
  phone: {
    type: String,
    required: function () { return this.authProvider === 'local'; },
    trim: true,
    maxlength: 20
  },
  cedula: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true, 
    minlength: 9, 
    maxlength: 9 
  },

  token: {
     type: String, 
     select: false 
  },
  googleId: {
     type: String, 
     unique: true, 
     sparse: true 
    },
  authProvider: { 
    type: String, 
    enum: ['local', 'google'], default: 'local' 
  },
  status: { 
    type: String, 
    enum: ['pending', 'active'], default: 'pending' 
  },
  
  verificationToken: { type: String },
  twoFactorCode: { type: String },
  twoFactorExpires: { type: Date }
}, { timestamps: true });

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', userSchema);
