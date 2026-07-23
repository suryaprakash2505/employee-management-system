import express from "express";

import { fetchEmployees,fetchEmployeeById,addEmployee,updateEmployee,deleteEmployee } from "../controllers/employeeController.js";

const router = express.Router();

router.get("/", fetchEmployees);
router.get("/:id",fetchEmployeeById);
router.post("/",addEmployee);
router.put("/:id",updateEmployee);
router.delete("/:id",deleteEmployee)

export default router;