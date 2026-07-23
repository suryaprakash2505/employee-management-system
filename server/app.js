import express from "express";
import cors from "cors";

import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();

app.use("/api/employees", employeeRoutes);

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send("Employee Management API");

});

export default app;