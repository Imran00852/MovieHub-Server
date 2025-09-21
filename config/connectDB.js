import mongoose from "mongoose";

export const connectDB = () => {
  mongoose
    .connect(process.env.MONGO_URI, { dbName: "MovieHub" })
    .then((c) => {
      console.log(`DB connected to ${c.connection.host}`);
    })
    .catch((err) => {
      console.log(err);
      process.exit(1);
    });
};
