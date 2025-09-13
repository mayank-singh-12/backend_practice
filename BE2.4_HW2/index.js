const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");
initializeDatabase();

const newHotel = {
  name: "Lake View",
  category: "Mid-Range",
  location: "124 Main Street, Anytown",
  rating: 3.2,
  reviews: [],
  website: "https://lake-view-example.com",
  phoneNumber: "+1234555890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Boating"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: false,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: false,
  photos: [
    "https://example.com/hotel1-photo1.jpg",
    "https://example.com/hotel1-photo2.jpg",
  ],
};

const newHotelOne = {
  name: "Sunset Resort",
  category: "Resort",
  location: "12 Main Road, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://sunset-example.com",
  phoneNumber: "+1299655890",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  amenities: [
    "Room Service",
    "Horse riding",
    "Boating",
    "Kids Play Area",
    "Bar",
  ],
  priceRange: "$$$$ (61+)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: true,
  isSpaAvailable: true,
  isRestaurantAvailable: true,
  photos: [
    "https://example.com/hotel2-photo1.jpg",
    "https://example.com/hotel2-photo2.jpg",
  ],
};

async function createHotel(newHotel) {
  const hotel = new Hotel(newHotel);
  const seedData = await hotel.save();
  console.log(seedData);
}

// createHotel(newHotel);
// createHotel(newHotelOne);

// Read all hotels from database.
async function readAllHotels() {
  const hotels = await Hotel.find();
}
// readAllHotels();

// Read hotel by name.
async function readHotelsByName(hotelName) {
  const hotel = await Hotel.findOne({ name: hotelName });
  console.log(hotel);
}
// readHotelsByName("Lake View");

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
  console.log(hotel);
}

// readHotelByPhoneNumber("+1299655890");

async function updateHotel(hotelId, dataToUpdate) {
  const updatedData = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, {
    new: true,
  });
  console.log(updatedData);
}

// updateHotel("681ef4d393636008909a47e4", { checkOutTime: "11:00 AM" });

async function updateHotelData(hotelName, dataToUpdate) {
  const updatedData = await Hotel.findOneAndUpdate(
    { name: hotelName },
    dataToUpdate,
    {
      new: true,
    }
  );
  console.log(updatedData);
}
// updateHotelData("Sunset Resort", { rating: 4.2 });

async function updateHotelDataUsingNumber(hotelPhoneNumber, dataToUpdate) {
  const updatedData = await Hotel.findOneAndUpdate(
    {
      phoneNumber: hotelPhoneNumber,
    },
    dataToUpdate,
    { new: true }
  );
  console.log(updatedData);
}
// updateHotelDataUsingNumber("+1299655890", { phoneNumber: "+1997687392" });

async function deleteHotelById(hotelId) {
  try {
    const deletedData = await Hotel.findByIdAndUpdate(hotelId);
    console.log(deletedData);
  } catch (error) {
    throw error;
  }
}
deleteHotelById("6817a820721fa7c765d7ee1d");

async function deleteHotelByName(hotelName) {
  try {
    const deletedData = await Hotel.findOneAndDelete(hotelName);
    console.log(deletedData);
  } catch (error) {
    throw error;
  }
}
deleteHotelByName({ name: "Sunset Resort" });
