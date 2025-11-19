import dotenv from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";
import cors from "cors";
import express from "express";

dotenv.config();
connectDB();

app.use(express.json());
app.use(cors({
  origin: ["https://dashboardfrontend1.netlify.app","http://localhost:5173"], 
  credentials: true, 
}));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
