import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployeeForm() {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    department: '',
    salary: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Retrieve existing employees from localStorage or initialize empty array
    const existingData = localStorage.getItem('employees');
    const employeesList = existingData ? JSON.parse(existingData) : [];
    
    // Add new employee with a unique ID
    const newEmployee = { ...employee, id: Date.now() };
    employeesList.push(newEmployee);
    
    // Save updated list back to localStorage
    localStorage.setItem('employees', JSON.stringify(employeesList));
    
    // Redirect to Employee List page
    navigate('/employees');
  };

  return (
    <div className="form-container">
      <h2>Add New Employee</h2>
      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={employee.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="department">Department:</label>
          <input
            type="text"
            id="department"
            name="department"
            value={employee.department}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="salary">Salary:</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            required
          />
        </div>
        
        <button type="submit" className="submit-btn">Save Employee</button>
      </form>
    </div>
  );
}

export default EmployeeForm;
