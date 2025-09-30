// import { useState } from 'react'
import Login from '../Components/AuthPage/Login'
import Signup from '../Components/AuthPage/Signup'
import ChatPage from '../Components/Homepage/ChatPage'
import Dashboard from '../Components/Homepage/Dashboard'
import ProfilePage from '../Components/Homepage/ProfilePage'
import Sidebar from '../Components/Homepage/Sidebar'
import Navbar from '../Components/NavbarPage/Navbar'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {

  return (
    <div>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path='/profile' element={<ProfilePage/>} />
          <Route path='/sidebar' element={<Sidebar/>} />
          <Route path='/chatpage' element={<ChatPage/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
