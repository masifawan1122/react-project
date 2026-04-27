import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './assets/Component/DashBoard'
import Navbar from './assets/Component/NavBar'
import SideBar from './assets/Component/SideBar'
import Sidebars from './assets/Component/SideBars'




const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/navbar' element={<Navbar />} />
        <Route path='/main' element={<SideBar />} />
      </Routes>
    </BrowserRouter>
    </>
      
  )
}

export default App