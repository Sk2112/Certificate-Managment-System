import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import CertificateDownload from './pages/CertificateDownload'
import AdminSignIn from './pages/admin/AdminSignIn'
import AdminSignUp from './pages/admin/AdminSignUp'
import CertificateForm from './pages/Dashboard/CertificateForm'
import CertificatesList from './pages/Dashboard/CertificatesList'
import Dashboard from './pages/Dashboard/Dashboard'
import { CertificateBuilder } from './pages/Dashboard'

const App = () => {
  return (
    <div>
  <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/certificate' element={<CertificateDownload/>}/>
<Route path='/AdminSignIn' element={<AdminSignIn/>}/>
<Route path='/AdminSignUp' element={<AdminSignUp/>}/>
<Route path='/form' element={<CertificateForm/>}/>
<Route path='/dashboard' element={<Dashboard/>}/>
<Route path='/certificates' element={<CertificatesList/>}/>
<Route path='/pdf' element={<CertificateBuilder/>}/>
  </Routes>

    </div>
  )
}

export default App