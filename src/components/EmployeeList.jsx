import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // Retrieve data from localStorage when component mounts
    const savedData = localStorage.getItem('employees');
    if (savedData) {
      setEmployees(JSON.parse(savedData));
    }
  }, []);

  return (
    <div className="list-container">
      <h2>Employee List</h2>
      
      {employees.length === 0 ? (
        <div className="empty-state">
          <p>No employees found.</p>
          <Link to="/" className="add-link">Add your first employee</Link>
        </div>
      ) : (
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>${emp.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;
