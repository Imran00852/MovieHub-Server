import express from "express";

import {
  createMovie,
  getMovies,
  getSingleMovie,
} from "../controllers/movie.js";
import { isAuthenticatedUser } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", isAuthenticatedUser, createMovie);
router.get("/", getMovies);
router.get("/:id", isAuthenticatedUser, getSingleMovie);

export default router;
