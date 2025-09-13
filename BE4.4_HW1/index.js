const { initializeDatabase } = require("./db/db.connect");
const Restaurant = require("./models/restaurant.models");
const express = require("express");
const app = express();
initializeDatabase();

app.use(express.json());

// createRestaurant(restaurantOne);
// createRestaurant(restaurantTwo);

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

async function deleteRestaurantById(restaurantId) {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(restaurantId);
    return restaurant;
  } catch {
    error;
  }
  {
    console.log("Error occured while finding restaurant:", error);
  }
}

app.delete("/restaurants/:restaurantId", async (req, res) => {
  try {
    const restaurant = await deleteRestaurantById(req.params.restaurantId);
    if (restaurant) {
      res.status(200).json({ message: "Restaurant deleted successfully." });
    } else {
      res.status(404).json({ error: "Restaurant not found." });
    }
  } catch {
    res.status(500).json({ error: "Error occured while finding restaurant." });
  }
});

async function updateByRestaurantId(restaurantId, dataToUpdate) {
  try {
    const updateData = await Restaurant.findByIdAndUpdate(
      restaurantId,
      dataToUpdate,
      { new: true }
    );
    return updateData;
  } catch (error) {
    console.log("Found error while updating the restaurant: ", error);
  }
}

app.post("/restaurants/:restaurantId", async (req, res) => {
  try {
    const updatedRestaurant = await updateByRestaurantId(
      req.params.restaurantId,
      req.body
    );
    if (updatedRestaurant) {
      res.status(200).json({
        message: "Restaurant updated successfully",
        restaurant: updatedRestaurant,
      });
    }
  } catch {
    res.status(500).json({ error: "Error occured while updating restaurant." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on PORT:", PORT);
});
