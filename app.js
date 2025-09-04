import express from "express";
import connectDB from "./db/index.js";
import dotenv from "dotenv";
import balanceRoutes from "./routes/balanceRoutes.js";

dotenv.config();

const port = process.env.PORT || 3000;
const app = express();

connectDB();

app.use(express.json());
app.use("/api", balanceRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the finance tracking application");
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
