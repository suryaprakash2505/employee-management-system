import pool from "../config/db.js";

// ==============================
// GET ALL EMPLOYEES
// ==============================
export const getAllEmployees = async () => {
    const [rows] = await pool.query(
        "SELECT * FROM employees"
    );

    return rows;
};


// ==============================
// GET EMPLOYEE BY ID
// ==============================
export const getEmployeeById = async (id) => {

    const [rows] = await pool.query(
        "SELECT * FROM employees WHERE id = ?",
        [id]
    );

    return rows;
};


// ==============================
// CREATE EMPLOYEE
// ==============================
export const createEmployee = async (data) => {

    const { name, email, department, salary } = data;

    const [result] = await pool.query(
        `INSERT INTO employees
        (name, email, department, salary)
        VALUES (?, ?, ?, ?)`,
        [name, email, department, salary]
    );

    return result;
};


// ==============================
// UPDATE EMPLOYEE
// ==============================
export const updateEmployeeById = async (id, data) => {

    const { name, email, department, salary } = data;

    const [result] = await pool.query(
        `UPDATE employees
         SET
            name = ?,
            email = ?,
            department = ?,
            salary = ?
         WHERE id = ?`,
        [name, email, department, salary, id]
    );

    return result;
};


// ==============================
// DELETE EMPLOYEE
// ==============================
export const deleteEmployeeById = async (id) => {

    const [result] = await pool.query(
        "DELETE FROM employees WHERE id = ?",
        [id]
    );

    return result;
};