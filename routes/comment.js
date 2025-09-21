import express from "express";
import { isAuthenticatedUser } from "../middlewares/auth.js";
import {
  createComment,
  deleteComment,
  editComment,
} from "../controllers/comment.js";

const router = express.Router();

router.post("/:movieId", isAuthenticatedUser, createComment);
router.put("/:commentId", isAuthenticatedUser, editComment);
router.delete("/:commentId", isAuthenticatedUser, deleteComment);

export default router;
