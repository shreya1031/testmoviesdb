import mongoose from "mongoose";

console.log("MONGO_URI =", process.env.MONGO_URI); // temporary debug

await mongoose.connect(process.env.MONGO_URI);
console.log("✅ Connected to MongoDB");

// =======================
// Schema + Model
// =======================
const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  year: { type: Number, required: true },
  rating: { type: String, required: true }
});

const Movie = mongoose.model("Movie", MovieSchema);

// =======================
// Initialize with insertMany()
// =======================
async function initializeMovies() {
  const count = await Movie.countDocuments();

  if (count === 0) {
    let movieArray = [
      { title: "Inception", year: 2010, rating: "PG-13" },
      { title: "Toy Story", year: 1995, rating: "G" },
      { title: "The Matrix", year: 1999, rating: "R" }
    ];

    await Movie.insertMany(movieArray);
    console.log("✅ Movies inserted");
  }
}

// =======================
// Get all movies
// =======================
async function getMovies() {
  return await Movie.find({});
}

// =======================
// updateMovieRating(title, newRating)
// =======================
async function updateMovieRating(title, newRating) {
  await Movie.updateOne(
    { title: String(title) },
    { $set: { rating: String(newRating) } }
  );
}

// =======================
// deleteMoviesByRating(rating)
// =======================
async function deleteMoviesByRating(rating) {
  await Movie.deleteMany({ rating: String(rating) });
}

export default {
  initializeMovies,
  getMovies,
  updateMovieRating,
  deleteMoviesByRating
};
