import express from "express";
import { summarisePage } from "../controllers/summaryController.js";

const router = express.Router();

router.post("/summarise", summarisePage);

export default router;
