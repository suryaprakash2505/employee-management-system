import { useState } from "react";
import api from "../services/api";

const EmployeeForm = () => {

    const [employee, setEmployee] = useState({

        name: "",
        email: "",
        department: "",
        salary: ""

    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await api.post("/employees", employee);

        alert("Employee Added");

    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                name="name"
                placeholder="Name"
                onChange={handleChange}
            />

            <input
                name="email"
                placeholder="Email"
                onChange={handleChange}
            />

            <input
                name="department"
                placeholder="Department"
                onChange={handleChange}
            />

            <input
                name="salary"
                placeholder="Salary"
                onChange={handleChange}
            />

            <button onClick={handleSubmit}>Add Employee</button>

        </form>

    );

};

export default EmployeeForm;