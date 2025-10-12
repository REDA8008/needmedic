const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(email) {
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
      },
      message: 'Please enter a valid email address'
    }  },
  password: {    type: String,
    required: true
  }
}, {
  timestamps: true
});
const userModel = mongoose.model("User",userSchema)
module.exports = userModel
//module.exports = mongoose.model('User', userSchema);