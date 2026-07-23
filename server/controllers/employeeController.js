import {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployeeById,
    deleteEmployeeById
} from "../models/employeeModel.js";


// GET ALL EMPLOYEES
export const fetchEmployees = async (req, res) => {
    try {

        const employees = await getAllEmployees();

        res.status(200).json(employees);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// GET EMPLOYEE BY ID
export const fetchEmployeeById = async (req, res) => {

    try {

        const { id } = req.params;

        const employee = await getEmployeeById(id);

        if (employee.length === 0) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json(employee[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// CREATE EMPLOYEE
export const addEmployee = async (req, res) => {

    try {

        await createEmployee(req.body);

        res.status(201).json({
            message: "Employee Added Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// UPDATE EMPLOYEE
export const updateEmployee = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await updateEmployeeById(id, req.body);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Updated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// DELETE EMPLOYEE
export const deleteEmployee = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await deleteEmployeeById(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};