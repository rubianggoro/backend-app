import express from "express";
import { AppDataSource } from "./infrastructure/database/data-source";
import userRoutes from "./interfaces/routes/user.route";

const app = express();

app.use(express.json());
app.use("/api", userRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected successfully!");
    app.listen(8000, () => {
      console.log("Server is running on http://localhost:8000");
    });
  })
  .catch((error) => console.log("Error: ", error));
