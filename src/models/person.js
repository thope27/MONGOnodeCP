// Import mongoose
const mongoose = require("mongoose");

// Create Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  favoriteFoods: [String],
});

// Create Model
const Person = mongoose.model("Person", personSchema);

// Export Model
module.exports = Person;