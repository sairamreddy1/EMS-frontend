import axios from "axios";

const EMPLOYEE_API_BASE_URL = "http://localhost:8080/api/employees";

export const getEmployees = () => {
    return axios.get(EMPLOYEE_API_BASE_URL+"/all");
}

export const getEmployee = (employeeId) => axios.get(EMPLOYEE_API_BASE_URL+"/"+employeeId);
export const deleteEmployee = (employeeId) => axios.delete(EMPLOYEE_API_BASE_URL+"/"+employeeId);