

const Person = require("../models/Person");

// Create person
const createAndSavePerson = async () => {
  const person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["Rice", "Pizza", "Pasta", "Burger", "Fries"],
  });

  return await person.save();
};

// Find by name
const findPeopleByName = async (personName) => {
  return await Person.find({ name: personName });
};

// Delete by id
const removeById = async (personId) => {
  return await Person.findByIdAndDelete(personId);
};

// Create multiple people
const createManyPeople = async (arrayOfPeople) => {
  try {
    const people = await Person.create(arrayOfPeople);

    return people;
  } catch (error) {
    throw error;
  }
};

// Find all people with a specific name
const findPeopleByName = async (personName) => {
  try {
    const people = await Person.find({
      name: personName,
    });

    return people;
  } catch (error) {
    throw error;
  }
};

// Find one person by favorite food
const findOneByFood = async (food) => {
  try {
    const person = await Person.findOne({
      favoriteFoods: food,
    });

    return person;
  } catch (error) {
    throw error;
  }
};

// Find a person by _id
const findPersonById = async (personId) => {
  try {
    const person = await Person.findById(personId);

    return person;
  } catch (error) {
    throw error;
  }
};

// Add hamburger to favorite foods
const findEditThenSave = async (personId) => {
  try {
    const person = await Person.findById(personId);

    person.favoriteFoods.push("hamburger");

    const updatedPerson = await person.save();

    return updatedPerson;
  } catch (error) {
    throw error;
  }
};

// Update age to 20
const findAndUpdate = async (personName) => {
  try {
    const updatedPerson =
      await Person.findOneAndUpdate(
        { name: personName },
        { age: 20 },
        { new: true }
      );

    return updatedPerson;
  } catch (error) {
    throw error;
  }
};

// Delete a person by id
const removeById = async (personId) => {
  try {
    const deletedPerson =
      await Person.findByIdAndDelete(personId);

    return deletedPerson;
  } catch (error) {
    throw error;
  }
};

// Remove all people named Mary
const removeManyPeople = async () => {
  try {
    const result = await Person.deleteMany({
      name: "Mary",
    });

    return result;
  } catch (error) {
    throw error;
  }
};

// Find burrito lovers
const queryChain = async () => {
  try {
    const data = await Person.find({
      favoriteFoods: "burritos",
    })
      .sort({ name: 1 })
      .limit(2)
      .select("-age");

    return data;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createAndSavePerson,
  findPeopleByName,
  removeById,
  createManyPeople,
  findOneByFood,
  findPersonById,
  createManyPeople,
  removeManyPeople,
  findEditThenSave,
  findAndUpdate,
  queryChain,
};