import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.ts";
import todoRoutes from "./routes/todoRoutes.ts";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  // res.send("<h1>Hello Node.js</h1>");
  res.json({ message: "Todo API is running" });
});

app.use("/api/todos", todoRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
