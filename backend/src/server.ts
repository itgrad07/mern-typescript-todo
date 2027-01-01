import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.ts";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello Node.js</h1>");
});

app.listen(() => {
  connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});
