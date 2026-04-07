import React, { useEffect, useState } from 'react';
import axios from "axios";
import { useNavigate, useParams } from 'react-router-dom';
import { getEmployee,deleteEmployee } from '../services/EmployeeService';

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const { id } = useParams();

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const navigator = useNavigate();

  useEffect(() => {
    if (id) {
      getEmployee(id)
        .then((response) => {
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [id]);

  const handleFirstName = (e) => setFirstName(e.target.value);
  const handleLastName = (e) => setLastName(e.target.value);
  const handleEmail = (e) => setEmail(e.target.value);

  const saveOrUpdateEmployee = (event) => {
    event.preventDefault();

    if (validateForm()) {
      const employee = { firstName, lastName, email };

      if (id) {
        // UPDATE
        axios.put(`http://localhost:8080/api/employees/${id}`, employee)
          .then((response) => {
            setMessage("Employee updated successfully!");
            setMessageType("success");
            navigator('/all');
          })
          .catch((error) => {
            setMessage("Error updating employee. Please try again.");
            setMessageType("error");
            console.error(error);
          });
      } else {
        // ADD
        axios.post("http://localhost:8080/api/employees/add-employee", employee)
          .then((response) => {
            setMessage("Employee saved successfully!");
            setMessageType("success");

            setFirstName('');
            setLastName('');
            setEmail('');

            navigator('/all');
          })
          .catch((error) => {
            setMessage("Error saving employee. Please try again.");
            setMessageType("error");
            console.error(error);
          });
      }
    }
  };


  function validateForm() {
    let valid = true;
    const errorsCopy = { ...errors };

    if (!firstName.trim()) {
      errorsCopy.firstName = "First name is required";
      valid = false;
    } else {
      errorsCopy.firstName = "";
    }

    if (!lastName.trim()) {
      errorsCopy.lastName = "Last name is required";
      valid = false;
    } else {
      errorsCopy.lastName = "";
    }

    if (!email.trim()) {
      errorsCopy.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errorsCopy.email = "Email is invalid";
      valid = false;
    } else {
      errorsCopy.email = "";
    }

    setErrors(errorsCopy);
    return valid;
  }

  function pageTitle() {
    if (id) {
      return <h2 className='text-center mb-4'>Update Employee</h2>;
    }
    return <h2 className='text-center mb-4'>Add Employee</h2>;
  }

  return (
    <div className='container mt-5 mb-5'>
      <div className='row'>
        <div className='card col-md-6 offset-md-3 shadow p-4'>
          {pageTitle()}
          <div className='card-body'>
            <form onSubmit={saveOrUpdateEmployee}>
              <div className='form-group mb-3'>
                <label className='form-label'>First Name</label>
                <input
                  type='text'
                  placeholder='Enter Employee First Name'
                  value={firstName}
                  onChange={handleFirstName}
                  className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                />
                {errors.firstName && (
                  <div className='invalid-feedback'>{errors.firstName}</div>
                )}
              </div>

              <div className='form-group mb-3'>
                <label className='form-label'>Last Name</label>
                <input
                  type='text'
                  placeholder='Enter Employee Last Name'
                  value={lastName}
                  onChange={handleLastName}
                  className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                />
                {errors.lastName && (
                  <div className='invalid-feedback'>{errors.lastName}</div>
                )}
              </div>

              <div className='form-group mb-3'>
                <label className='form-label'>Email</label>
                <input
                  type='email'
                  placeholder='Enter Employee Email'
                  value={email}
                  onChange={handleEmail}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                />
                {errors.email && (
                  <div className='invalid-feedback'>{errors.email}</div>
                )}
              </div>

              <button type='submit' className='btn btn-success w-100'>
                {id ? "Update" : "Submit"}
              </button>
            </form>

            {message && (
              <div
                className={`alert mt-3 ${
                  messageType === 'success' ? 'alert-success' : 'alert-danger'
                }`}
                role='alert'
              >
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;