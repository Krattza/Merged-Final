import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import VerifyOtp from "./pages/VerifyOtp";

import Citizen from "./pages/citizen/Citizen";
import Admin from "./pages/admin/Admin";
import Registration from "./pages/citizen/Registration";
import Preview from "./pages/citizen/Preview";
import Payment from "./components/citizen/payments/Payment";
import ESign from "./components/citizen/esign/ESign";
import FullSigned from "./components/citizen/esign/FullSigned";

import AdminDashboard from "./pages/admin/AdminDashBoard";
import Amendments from "./pages/citizen/Amendments";
import Renewal from "./pages/citizen/Renewal";

function App() {

  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  // Home page should be login and registration
  useEffect(()=>{
    async function getCurrentUser() {
      let response = await fetch('http://localhost:8500/api/users/me', {
        method: 'GET',
        credentials: 'include'
      })

      if(response.status === 401) {
        const refreshRes = await fetch('http://localhost:8500/api/users/refresh', {
          method: 'POST',
          credentials: 'include'
        })

        if(!refreshRes.ok) {
          alert('Session Expired! Log In Again')
        }
      }
      response = await fetch('http://localhost:8500/api/users/me', {
        method: 'GET',
        credentials: 'include'
      })
      const result = await response.json()

      console.log(result)
      // console.log(result)
      setFirstName(result.first_name)
      setLastName(result.last_name)
      setEmail(result.email)
    }
    getCurrentUser()
  }, [])

  useEffect(()=> {
    console.log(firstName)
  }, [firstName])

  return (
    <>
      <Routes>
        <Route path="/" element={<Home setEmail={setEmail}/>}></Route>
        <Route path="/verify-otp"  element={<VerifyOtp email={email}/>}></Route>

        
        <Route path="/admin"  element={<AdminDashboard email={email} />}></Route>
        <Route path='/citizen' element={<Citizen email={email} firstName={firstName} lastName={lastName}/>}></Route>
        <Route path='/registration' element={<Registration email={email} firstName={firstName}/>}></Route>
        <Route path='/preview' element={<Preview email={email}/>}></Route>
        <Route path='/payment' element={<Payment email={email}/>}></Route>
        <Route path='/sign' element={<ESign email={email}/>}></Route>
        <Route path='/final-page' element={<FullSigned email={email}/>}></Route>

        <Route path='/amendments' element={<Amendments email={email}/>}></Route>
        <Route path='/renewal' element={<Renewal email={email}/>}/>
        
      </Routes>
    </>
  );
}

export default App;
