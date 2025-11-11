import express from "express";

const app = express();

app.use(express.json()); // parse JSON

import studentRoutes from "./routes/student.route.js";
import { errorHandler } from "./middlewares/error.middlewares.js";

app.use("/api/students", studentRoutes);



app.use(errorHandler)


export default app;
