import mongoose from "mongoose";
import { Movie } from "../models/movie.js";

const adminUserId = "68ce914c629c0c7718412e05";

const movies = [
  {
    title: "HAM AAPKE HAIN KOUN",
    description: "One of the best movies in the market at the moment!!!",
    added_by: adminUserId,
  },
  {
    title: "Inception",
    description:
      "A thief who steals corporate secrets through dream-sharing technology.",
    added_by: adminUserId,
  },
  {
    title: "Interstellar",
    description:
      "Explorers travel through a wormhole in space to save humanity.",
    added_by: adminUserId,
  },
  {
    title: "The Dark Knight",
    description: "Batman faces the Joker in Gotham City.",
    added_by: adminUserId,
  },
  {
    title: "The Matrix",
    description:
      "A hacker discovers the reality he knows is a simulated world.",
    added_by: adminUserId,
  },
  {
    title: "Avengers: Endgame",
    description:
      "The Avengers assemble to reverse the damage caused by Thanos.",
    added_by: adminUserId,
  },
  {
    title: "Gladiator",
    description: "A betrayed Roman general seeks revenge in the arena.",
    added_by: adminUserId,
  },
  {
    title: "Titanic",
    description: "A love story unfolds aboard the doomed ship.",
    added_by: adminUserId,
  },
  {
    title: "The Lion King",
    description:
      "A young lion prince flees his kingdom only to learn the true meaning of responsibility.",
    added_by: adminUserId,
  },
  {
    title: "Jurassic Park",
    description:
      "Scientists bring dinosaurs back to life, with terrifying results.",
    added_by: adminUserId,
  },
];

const seedMovies = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/MovieHub", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    await Movie.insertMany(movies);
    console.log("10 movies added successfully!");
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
};

seedMovies();
