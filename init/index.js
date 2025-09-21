//Initialise logic

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/arovia";
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  // creates new array and in the new array data will be inserted
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "68adcb726b5f4a364d4201d3",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialised");
};

initDB();
