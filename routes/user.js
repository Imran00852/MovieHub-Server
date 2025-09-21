import { Router } from "express";
import { getUser, login, logout, register } from "../controllers/user.js";
import { isAuthenticatedUser } from "../middlewares/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", isAuthenticatedUser, getUser);
router.get("/logout", logout);

export default router;
