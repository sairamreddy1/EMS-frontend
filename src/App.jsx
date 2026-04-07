import './App.css'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <HeaderComponent />

        <div className="content-wrap">
          <Routes>
            {/* http://localhost:3000/all */}
            <Route path='/all' element={<ListEmployeeComponent />} />

            {/* http://localhost:3000/employees/all */}
            <Route path='/employees/all' element={<ListEmployeeComponent />} />

            {/* http://localhost:3000/add-employee */}
            <Route path='/add-employee' element={<EmployeeComponent />} />
            <Route path='/update-employee/:id' element={<EmployeeComponent />} />
          </Routes>
        </div>

        <FooterComponent />
      </div>
    </BrowserRouter>
  )
}

export default App