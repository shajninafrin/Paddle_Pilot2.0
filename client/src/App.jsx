import React from 'react'
import Navbar from './components/Navbar'
import {Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import CycleDetails from './pages/CycleDetails'
import Cycles from './pages/Cycles'
import {useState} from "react"
import Footer from './components/Footer'
import Login from './components/Login'
import MyBookings from './pages/MyBookings'
import { Toaster} from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

const App =() =>{

  
  const {showLogin} =useAppContext()
  const isOwnerPath = useLocation().pathname.startsWith('/owner')
  return (
    <>
    <Toaster />
      {showLogin && <Login/>}

      
      {!isOwnerPath && <Navbar/>}


    <Routes>
      <Route path='/' element= {<Home/>}/>
      <Route path='/cycle-details/:id' element= {<CycleDetails/>}/>
      <Route path='/cycles' element= {<Cycles/>}/>
      <Route path='/my-bookings' element={<MyBookings/>}/>
      
     
      

    </Routes>

    {!isOwnerPath && <Footer/>}
    </>
     
  )
}

export default App;
