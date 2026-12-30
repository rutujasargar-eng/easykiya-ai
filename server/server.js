import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import deliveryRoutes from "./routes/deliveryRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("EasyKiya AI Backend is running!");
});

app.use("/api/deliveries", deliveryRoutes);
app.use("/api/ai", aiRoutes);

app.listen(PORT, () => {
  console.log(`EasyKiya AI Backend running on port ${PORT}`);
});
