# Employee App - React & LocalStorage

A simple, beginner-friendly React application to capture employee data and store it using HTML5 LocalStorage.

## Features
- Add new employees with Name, Email, Department, and Salary.
- View a list of all added employees.
- Data persists across page reloads using browser's `localStorage`.
- Simple and clean UI.
- Built using Vite, React, and React Router DOM.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the app:**
   Navigate to `http://localhost:5173` in your browser.

## Project Structure
- `src/App.jsx`: Main application routing.
- `src/components/EmployeeForm.jsx`: Form to add a new employee.
- `src/components/EmployeeList.jsx`: Table to display all employees.
- `src/index.css`: Application styles.