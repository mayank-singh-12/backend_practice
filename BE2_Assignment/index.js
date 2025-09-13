const { initializeDatabase } = require("./db/db.connect");
const Car = require("./models/cars.models");

initializeDatabase();

const carData = {
  brand: "Ford",
  model: "Mustang",
  year: 2019,
  bodyStyle: "Convertible",
  fuelType: "Gasoline",
  transmission: "Automatic",
  engine: "5.0L V8",
  mileage: 25000,
  color: "Red",
  price: 3500000,
  condition: "Used",
  description: "Exciting Ford Mustang convertible with powerful V8 engine.",
  photos: [
    "https://example.com/mustang-photo1.jpg",
    "https://example.com/mustang-photo2.jpg",
    "https://example.com/mustang-photo3.jpg",
  ],
};

const carDataTwo = {
  brand: "Honda",
  model: "Civic",
  year: 2018,
  bodyStyle: "Coupe",
  fuelType: "Gasoline",
  transmission: "Manual",
  engine: "1.5L Turbocharged Inline-4",
  mileage: 40000,
  color: "Black",
  price: 1800000,
  condition: "Used",
  description: "Sporty Civic coupe with low mileage and manual transmission.",
  photos: [
    "https://example.com/civic-photo1.jpg",
    "https://example.com/civic-photo2.jpg",
    "https://example.com/civic-photo3.jpg",
  ],
};

async function createCar(carData) {
  try {
    const newCar = new Car({
      brand: carData.brand,
      model: carData.model,
      year: carData.year,
      bodyStyle: carData.bodyStyle,
      fuelType: carData.fuelType,
      transmission: carData.transmission,
      engine: carData.engine,
      mileage: carData.mileage,
      color: carData.color,
      price: carData.price,
      condition: carData.condition,
      description: carData.description,
      photos: carData.photos,
    });
    const seedData = await newCar.save();
    console.log(seedData);
  } catch (error) {
    throw error;
  }
}

// createCar(carDataTwo);

async function readAllCars() {
  try {
    const cars = await Car.find();
    console.log("All Cars:", cars);
  } catch (error) {
    console.log("Error in founding all cars:", cars);
  }
}
// readAllCars();

async function carsByBrand(brandName) {
  try {
    const car = await Car.find({ brand: brandName });
    console.log(`Cars of ${brandName} brand: `, car);
  } catch (error) {
    console.log("Found error in finding car of given brand: ", error);
  }
}
// carsByBrand("Ford");

async function readcarsByColor(carColor) {
  try {
    const cars = await Car.find({ color: carColor });
    console.log(`Cars of ${carColor} color: `, cars);
  } catch (error) {
    console.log(`Error while finding cars of ${carColor} color:`, error);
  }
}
// readcarsByColor("Black");

async function updateCarWithModel(carModel, dataToUpdate) {
  try {
    const updatedData = await Car.findOneAndUpdate(
      { model: carModel },
      dataToUpdate,
      { new: true }
    );
    console.log("Updated Car data: ", updatedData);
  } catch (error) {
    console.log("Failed to update car price:", error);
  }
}
// updateCarWithModel("Corolla", { price: 2300000 });

async function updateCarData(carModel, dataToUpdate) {
  try {
    const updatedData = await Car.findOneAndUpdate(
      { model: carModel },
      dataToUpdate,
      { new: true }
    );
    console.log("Updated Car Data: ", updatedData);
  } catch (error) {
    console.log("found Error while updating the condition:", error);
  }
}
// updateCarData("Model S", { condition: "Used" });

async function deleteCarById(carId) {
  try {
    const deletedData = await Car.findByIdAndDelete(carId);
    console.log(deletedData);
  } catch (error) {
    console.log("Error found while deleting:", error);
  }
}
// deleteCarById("6814fecb5c1c46b3c242296f");

async function deleteCarByBodyStyle(carBodyStyle) {
  try {
    const deletedData = await Car.findOneAndDelete({ bodyStyle: carBodyStyle });
    console.log("Deleted Data:", deletedData);
  } catch (error) {
    console.log("Error found while deleting data:", error);
  }
}
deleteCarByBodyStyle("Coupe");
