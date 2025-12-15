const mongoose = require('mongoose');

const projectSchema = mongoose.Schema({
  pageName: String,
  email: String,
  title: String,
  description: String,
  altitude: {
    type: Number,
    required: true,
    min: 0
  },
  difficultyLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  audience: [],
  routePoints: [
    {
      lat: Number,
      lng: Number
    }
  ],
});

module.exports = mongoose.model('Project', projectSchema);