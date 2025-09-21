// model:listing -> place(apartment,villa,flat,house,hotel,etc)

const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review");

// Schema
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: String,
    filename: String,
  },
  price: Number,
  location: String,
  country: String,

  // Listing   b  owner field for userSchema
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  // adding review in listing
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: Listing.reviews } });
  }
});

// model
const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
