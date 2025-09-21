import jwt from "jsonwebtoken";
import { User } from "../models/user.js";

export const isAuthenticatedUser = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res.status(403).json({
        success: false,
        msg: "Login first!",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded._id);
    req.user = user;
    next();
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      msg: "Access denied. Admins only!",
    });
  }
  next();
};
