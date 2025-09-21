import express from "express";
import {
  adminDeleteMovie,
  adminDeleteComment,
  getTopMovies,
} from "../controllers/admin.js";
import { isAuthenticatedUser, isAdmin } from "../middlewares/auth.js";

const router = express.Router();

// delete movie
router.delete(
  "/movies/:movieId",
  isAuthenticatedUser,
  isAdmin,
  adminDeleteMovie
);

// delete comment
router.delete(
  "/comments/:commentId",
  isAuthenticatedUser,
  isAdmin,
  adminDeleteComment
);

// top movies leaderboard
router.get("/movies", isAuthenticatedUser, isAdmin, getTopMovies);

export default router;
