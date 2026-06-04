import React from "react";
import EmployeesItem from "../components/EmployeesItem";
import EmployeeList from "../data/EmployeeList";
import "../styles/Employees.css";

function Employees() {
  return (
    <div>
      <h1>Employees 🧑‍💼</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Position</th>
          </tr>
        </thead>
        <tbody>
          {EmployeeList.map((emp, index) => (
            <EmployeesItem
              key={index}
              name={emp.name}
              email={emp.email}
              phone={emp.phone}
              position={emp.position}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;