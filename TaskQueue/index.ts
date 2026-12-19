import express, { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config(); // .env file ke variables ko process.env mein load karta hai

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: JSON body parse karne ke liye
app.use(express.json());

// Health check route
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});