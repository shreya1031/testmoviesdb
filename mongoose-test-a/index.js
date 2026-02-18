import express from "express";
import dotenv from "dotenv";
import "dotenv/config";
import petDB from "./components/pets/db.js"; 

await petDB.initializeMovies();    


dotenv.config();

const app = express();

// Initialize DB data
await petDB.initializeMovies();

// Home route
app.get("/", async (req, res) => {
  const movies = await petDB.getMovies();

  let html = "<h1>Movies</h1><ul>";

  movies.forEach(m => {
    html += `<li>${m.title} (${m.year}) - ${m.rating}</li>`;
  });

  html += "</ul>";

  res.send(html);
});

// Update demo
app.get("/update", async (req, res) => {
  await petDB.updateMovieRating("Toy Story", "PG");
  res.send("Updated rating!");
});

// Delete demo
app.get("/delete", async (req, res) => {
  await petDB.deleteMoviesByRating("R");
  res.send("Deleted R movies!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});