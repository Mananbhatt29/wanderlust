const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const placeholderUrl = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80";



const listingSchema = new Schema({
    title: {
        type:String,
        required: true,
    },
    description: String,
    image: {
    type: String,
    default: placeholderUrl,
    set: v => {
      if (v && typeof v === "object" && typeof v.url === "string") {
        return v.url;
      }
      if (typeof v === "string") {
        return v === "" ? placeholderUrl : v;
      }
      return placeholderUrl;
    },
  },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;