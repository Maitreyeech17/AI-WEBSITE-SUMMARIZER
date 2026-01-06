import express from "express";
import cors from "cors";
import summaryRoutes from "./routes/summaryRoutes.js";

const app = express();

// ✅ Enable CORS for frontend
app.use(cors({
  origin: "http://localhost:3001",
}));

app.use(express.json());

app.use("/api", summaryRoutes);

export default app;
