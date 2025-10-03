import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import projectRoutes from "./routes/project.Route.js";
import taskRoutes from "./routes/task.Route.js";

dotenv.config();
connectDb();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());


app.use("/api/projects", projectRoutes);
app.use("/api/task", taskRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});