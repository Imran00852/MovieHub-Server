import express from "express";
import { isAuthenticatedUser } from "../middlewares/auth.js";
import { voteAMovie } from "../controllers/vote.js";

const router = express.Router();

router.post("/:movieId", isAuthenticatedUser, voteAMovie);

export default router;
