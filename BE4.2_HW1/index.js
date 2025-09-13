const { initializeDatabase } = require("./db/db.connect");
const Restaurant = require("./models/restaurant.models");
const express = require("express");
const app = express();
initializeDatabase();

app.use(express.json());

const newRestaurant = {
  name: "Yo China",
  cuisine: ["Chinese", "Italian"],
  location: "MG Road, Bangalore",
  rating: 3.9,
  reviews: [],
  website: "https://yo-example.com",
  phoneNumber: "+1288997392",
  openHours: "Tue-Sun: 10:00 AM - 11:00 PM",
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isDeliveryAvailable: false,
  menuUrl: "https://yo-example.com/menu",
  photos: [
    "https://example.com/yo-photo1.jpg",
    "https://example.com/yo-photo2.jpg",
    "https://example.com/yo-photo3.jpg",
  ],
};

async function createRestaurant(newRestaurant) {
  try {
    const restaurant = new Restaurant(newRestaurant);
    const saveData = await restaurant.save();
    return saveData;
  } catch (error) {
    console.log("Found error while creating new restaurant:", error);
  }
}

app.post("/restaurants", async (req, res) => {
  try {
    const savedData = await createRestaurant(req.body);
    res.status(201).json({
      message: "Restaurant saved successfully.",
      restaurant: savedData,
    });
  } catch {
    res
      .status(500)
      .json({ error: "Error occured while adding new restaurant." });
  }
});

async function readAllRestaurants() {
  const restaurants = await Restaurant.find();
  return restaurants;
}

app.get("/restaurants", async (req, res) => {
  try {
    const restaurants = await readAllRestaurants();
    if (restaurants.length != 0) {
      res.send(restaurants);
    } else {
      res.status(402).json({ error: "Restaurants not found." });
    }
  } catch {
    res.status(500).json({ error: "Error in fetching data." });
  }
});

// readAllRestaurants();

async function readRestaurantsByName(movieName) {
  const restaurant = await Restaurant.findOne({ name: movieName });
  return restaurant;
}

// readRestaurantsByName("Yo China");

app.get("/restaurants/:restaurantName", async (req, res) => {
  try {
    const restaurant = await readRestaurantsByName(req.params.restaurantName);
    console.log(restaurant);
    if (restaurant) {
      res.json(restaurant);
    } else {
      res.status(404).json({ error: "Restaurant not found." });
    }
  } catch {
    res.status(500).json({ error: "Failed to fetch data." });
  }
});

async function readRestaurantsWithReservations(reservation) {
  const restaurant = await Restaurant.find({ reservationsNeeded: reservation });
  console.log(restaurant);
}

// readRestaurantsWithReservations(true);

async function readRestaurantsWithDelivery(delivery) {
  const restaurant = await Restaurant.find({ isDeliveryAvailable: delivery });
  console.log(restaurant);
}

// readRestaurantsWithDelivery(true);

async function readRestaurantsByPhoneNumber(phoneNumber) {
  const restaurant = await Restaurant.findOne({ phoneNumber: phoneNumber });
  return restaurant;
}

app.get("/restaurants/directory/:phoneNumber", async (req, res) => {
  try {
    const restaurant = await readRestaurantsByPhoneNumber(
      req.params.phoneNumber
    );
    if (restaurant) {
      res.json(restaurant);
    } else {
      res.status(404).json({ error: "Restaurant not found." });
    }
  } catch {
    res.status(500).json({ error: "Failed to fetch data." });
  }
});

async function readRestaurantsByCuisine(cuisine) {
  const restaurant = await Restaurant.findOne({ cuisine: cuisine });
  return restaurant;
}

app.get("/restaurants/cuisine/:cuisineName", async (req, res) => {
  try {
    const restaurant = await readRestaurantsByCuisine(req.params.cuisineName);
    if (restaurant) {
      res.json(restaurant);
    } else {
      res.status(404).json({ error: "Restaurant not found." });
    }
  } catch {
    res.status(500).json({ error: "Failed to fetch data." });
  }
});

async function getRestaurantByLocation(location) {
  const restaurant = await Restaurant.find({ location: location });
  return restaurant;
}

app.get("/restaurants/location/:restaurantLocation", async (req, res) => {
  try {
    const restaurants = await getRestaurantByLocation(
      req.params.restaurantLocation
    );
    if (restaurants.length != 0) {
      res.json(restaurants);
    } else {
      res.status(404).json({ error: "Restaurants not found." });
    }
  } catch {
    res.status(500).json({ error: "Failed to fetch data." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on PORT:", PORT);
});
