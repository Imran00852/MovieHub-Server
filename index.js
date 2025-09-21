import express from "express";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/connectDB.js";

import userRoutes from "./routes/user.js";
import movieRoutes from "./routes/movie.js";
import voteRoutes from "./routes/vote.js";
import commentRoutes from "./routes/comment.js";
import adminRoutes from "./routes/admin.js";

config({
  path: "./.env",
});

connectDB();

const app = express();

app.use(
  cors({
    origin: [process.env.FRONTEND_URI],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

//apis
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/movies", movieRoutes);
app.use("/api/v1/votes", voteRoutes);
app.use("/api/v1/comments", commentRoutes);
app.use("/api/v1/admin", adminRoutes);

//home route
app.get("/", (req, res) => {
  res.json({
    msg: "Welcome to backend API's",
  });
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
