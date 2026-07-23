import {useEffect,useState} from "react";

import api from "../services/api";
const [employees,setEmployees]=useState([]);
useEffect(()=>{

    getEmployees();

},[]);

const getEmployees=async()=>{

    const res=await api.get("/employees");

    setEmployees(res.data);

}

function Employees() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold">
        Employee List
      </h1>

            {employees.map((emp)=>(
              <div key={emp.id}>
                 {emp.name}
                </div>
              ))}
    </div>
  );
}

export default Employees;