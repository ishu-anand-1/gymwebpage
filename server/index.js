import express from "express";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes.js";
import contactRoutes from "./routes/contact.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", bookingRoutes);
app.use("/api", contactRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
