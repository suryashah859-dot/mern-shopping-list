import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import itemRoutes from "./routes/items.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

// Reuse one database connection across requests
let dbPromise;
app.use(async (_req, _res, next) => {
  try {
    dbPromise ||= connectDB();
    await dbPromise;
    next();
  } catch (error) {
    dbPromise = null;
    next(error);
  }
});

app.use("/api/items", itemRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Server error. Please try again." });
});

// Start a local server only outside Vercel
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
}

export default app;