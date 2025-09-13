const { initializeDatabase } = require("./db/db.connect");
const Restaurant = require("./models/restaurant.models");
initializeDatabase();

const restaurantOne = {
  name: "Somi",
  cuisine: ["Greek"],
  location: "11 Main Road, Gem",
  rating: 4.3,
  reviews: [],
  website: "https://somi-example.com",
  phoneNumber: "+1234997390",
  openHours: "Tue-Sun: 11:00 AM - 10:00 P M",
  priceRange: "$$ (11-30)",
  reservationsNeeded: false,
  isDeliveryAvailable: true,
  menuUrl: "https://somi-example.com/menu",
  photos: [
    "https://example.com/somi-photo1.jpg",
    "https://example.com/somi-photo2.jpg",
  ],
};

const restaurantTwo = {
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
    const seedData = await restaurant.save();
    console.log(seedData);
  } catch (error) {
    throw error;
  }
}

// createRestaurant(restaurantOne);
// createRestaurant(restaurantTwo);

async function readAllRestaurants() {
  const restaurants = await Restaurant.find();
  console.log(restaurants);
}

// readAllRestaurants();

async function readRestaurantsByName(movieName) {
  const restaurant = await Restaurant.findOne({ name: movieName });
  console.log(restaurant);
}

// readRestaurantsByName("Yo China");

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
  console.log(restaurant);
}

// readRestaurantsByPhoneNumber("+1288997392");

async function readRestaurantsByCuisine(cuisine) {
  const restaurants = await Restaurant.find({ cuisine: cuisine });
  console.log(restaurants);
}
// readRestaurantsByCuisine("Spanish");

async function updateRestaurantData(restaurantId, dataToUpdate) {
  const updatedData = await Restaurant.findByIdAndUpdate(
    restaurantId,
    dataToUpdate,
    {
      new: true,
    }
  );
  console.log(updatedData);
}
updateRestaurantData("681a3285931c4934d5e7efdb", { rating: 4.1 });

async function updateRestaurant(restaurantName, dataToUpdate) {
  const updatedData = await Restaurant.findOneAndUpdate(
    { name: restaurantName },
    dataToUpdate,
    { new: true }
  );
  console.log(updatedData);
}

// updateRestaurant("Somi", { name: "Som Sarovar" });

async function updateRestaurantPhoneNumber(
  restaurantPhoneNumber,
  dataToUpdate
) {
  const updatedData = await Restaurant.findOneAndUpdate(
    {
      phoneNumber: restaurantPhoneNumber,
    },
    dataToUpdate,
    { new: true }
  );
  console.log(updatedData);
}

// updateRestaurantPhoneNumber("+1288997392", { isDeliveryAvailable: true });

async function deleteRestaurantById(restaurantId) {
  try {
    const deletedData = await Restaurant.findByIdAndDelete(restaurantId);
    console.log("Deleted Restaurant:", deletedData);
  } catch (error) {
    throw error;
  }
}
deleteRestaurantById("681796cf08faf6fecb47c8f9");

async function deleteRestaurantByName(restaurantName) {
  try {
    const deletedData = await Restaurant.findOneAndDelete(restaurantName);
    console.log("Deleted restaurant:", deletedData);
  } catch (error) {
    throw error;
  }
}
deleteRestaurantByName({ name: "Yo China" });