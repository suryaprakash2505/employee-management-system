import { useEffect, useState } from "react";
import api from "../services/api";

const EmployeeList = () => {

    const [employees, setEmployees] = useState([]);

    const getEmployees = async () => {

        const res = await api.get("/employees");

        setEmployees(res.data);

    };
    const handledelete = async(id)=>{
        try{
            await api.delete(`employees\${id}`)
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        getEmployees();
    }, []);

    return (

        <div>

            <h2>Employee List</h2>

            {employees.map((emp) => (

                <div key={emp.id}>

                    <h3>{emp.name}</h3>

                    <p>{emp.email}</p>

                    <p>{emp.department}</p>

                    <p>{emp.salary}</p>

                    <button onClick={()=>handledelete(emp.id)} className="pd-2px mg-2px text-3xl font-black">delete</button>

                </div>

            ))}

        </div>

    );

};

export default EmployeeList;