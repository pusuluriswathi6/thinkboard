import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/notes",notesRoutes);

connectDB().then(() => {
  const PORT = process.env.PORT || 5003;
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
});
    
