import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <h1>Employee App</h1>
          <div className="nav-links">
            <Link to="/">Add Employee</Link>
            <Link to="/employees">Employee List</Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<EmployeeForm />} />
            <Route path="/employees" element={<EmployeeList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
