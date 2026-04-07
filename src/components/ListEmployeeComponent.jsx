import React, { useEffect, useState } from 'react'
import { getEmployees, deleteEmployee} from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigator = useNavigate();

  useEffect(() => {
    getEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  function addNewEmployee() {
    navigator('/add-employee');
  }
  function updateEmployee(id) {
    navigator(`/update-employee/${id}`);
  }
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployee(id)
        .then(() => {
          alert("Employee deleted successfully!");
          getEmployees(); // Refresh the list
        })
        .catch((error) => {
          console.error("Error deleting employee:", error);
        });
    }
  };
  

  return (
    <div className='container mt-4 mb-4'>
      <h2 className='text-center mb-3'>List of Employees</h2>

      <button className='btn btn-primary mb-3' onClick={addNewEmployee}>
        Add Employee
      </button>

      <div className="table-container">
        <table className='table table-striped table-bordered '>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee First Name</th>
              <th>Employee Last Name</th>
              <th>Employee Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>
                <td>
                  <button className='btn btn-info' 
                  onClick={()=>updateEmployee(employee.id)}>Update</button>

                  <button className='btn btn-danger ms-2'
                  onClick={()=>handleDelete(employee.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListEmployeeComponent;