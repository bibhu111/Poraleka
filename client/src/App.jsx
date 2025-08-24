import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import AllRooms from './pages/AllRooms' // <-- Correct import
import RoomDetail from './pages/RoomDetail' // <-- Correct import
import MyBookings from './pages/MyBookings' // <-- Correct import
import HotelReg from './components/HotelReg'
import Layout from './pages/hotelOwner/Layout' // <-- Correct import
import Dashboard from './pages/hotelOwner/Dashboard' // <-- Correct import
import AddRoom from './pages/hotelOwner/Addroom' // <-- Correct import
import ListRoom from './pages/hotelOwner/ListRoom' // <-- Correct import
import {Toaster} from 'react-hot-toast'
import { useAppContext } from './Context/AppContext' // <-- Correct import
const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");
  const {showHotelReg} = useAppContext();
  return (
    <div>
      <Toaster />
      {!isOwnerPath && <Navbar />}
      {showHotelReg && <HotelReg />}
      <div className='pt-0 min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/courses' element={<AllRooms />} />
          <Route path='/room/:id' element={<RoomDetail />} />
          <Route path='/my-bookings' element={<MyBookings />} />
          <Route path='/owner' element={<Layout/>}>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />


          </Route>
          {/* Add other routes as needed */}
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App