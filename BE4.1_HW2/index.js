const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");
const express = require("express");
const app = express();
initializeDatabase();
app.use(express.json());



// Read all hotels from database.
async function readAllHotels() {
  const hotels = await Hotel.find();
  return hotels;
}
// readAllHotels();
app.get("/hotels", async (req, res) => {
  try {
    const hotels = await readAllHotels();
    if (hotels.length != 0) {
      res.json(hotels);
    } else {
      res.status(404), json({ error: "Hotels not found." });
    }
  } catch {
    res.status(500).json({ error: "Error while fetching data." });
  }
});

// Read hotel by name.
async function readHotelsByName(hotelName) {
  const hotel = await Hotel.findOne({ name: hotelName });
  return hotel;
}
// readHotelsByName("Lake View");

app.get("/hotels/:hotelName", async (req, res) => {
  try {
    const hotel = await readHotelsByName(req.params.hotelName);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found." });
    }
  } catch {
    res.status(500).json({ error: "Error while fetching data." });
  }
});

// Read hotel with parking space.
async function readHotelsByParkingSpace(parking) {
  const hotels = await Hotel.find({ isParkingAvailable: parking });
  console.log(hotels);
}

// readHotelsByParkingSpace(true);

async function readHotelsByRestaurantSpace(restaurant) {
  console.log("-------Hotels---------");
  const hotels = await Hotel.find({ isRestaurantAvailable: restaurant });
  console.log(hotels);
}

// readHotelsByRestaurantSpace(true);

async function readHotelsByCategory(selectedCategory) {
  const hotels = await Hotel.find({ category: selectedCategory });
  console.log(hotels);
}
// readHotelsByCategory("Mid-Range");

async function readHotelsByPriceRange(givenPriceRange) {
  const hotels = await Hotel.find({ priceRange: givenPriceRange });
  console.log(hotels);
}
// readHotelsByPriceRange("$$$$ (61+)");

async function readHotelsByRating(givenRating) {
  const hotels = await Hotel.find({ rating: givenRating });
  console.log(hotels);
}
// readHotelsByRating(4);

async function readHotelByPhoneNumber(givenPhoneNumber) {
  const hotel = await Hotel.findOne({ phoneNumber: givenPhoneNumber });
  return hotel;
}

// readHotelByPhoneNumber("+1299655890");
app.get("/hotels/directory/:phoneNumber", async (req, res) => {
  try {
    const hotel = await readHotelByPhoneNumber(req.params.phoneNumber);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found." });
    }
  } catch {
    res.status(500).json({ error: "Error while fetching data." });
  }
});

async function getHotelByRating(rating) {
  const hotel = await Hotel.findOne({ rating: rating });
  return hotel;
}

app.get("/hotels/rating/:hotelRating", async (req, res) => {
  try {
    const hotel = await getHotelByRating(req.params.hotelRating);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found." });
    }
  } catch {
    res.status(500).json({ error: "Error while fetching data." });
  }
});

async function getHotelByCatgory(category) {
  const hotel = await Hotel.find({ category: category });
  return hotel;
}

app.get("/hotels/category/:category", async (req, res) => {
  try {
    const hotels = await getHotelByCatgory(req.params.category);
    if (hotels) {
      res.json(hotels);
    } else {
      res.status(404).json({ error: "Hotel not found." });
    }
  } catch {
    res.status(500).json({ error: "Error while fetching data." });
  }
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("Server running on PORT:", PORT);
});