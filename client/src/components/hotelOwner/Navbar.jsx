import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { UserButton } from '@clerk/clerk-react'

const Navbar = () => {
  return (
    <div className='flex items-centers justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white transition-all duration-300'>
        <Link to='/'>
        {/* <img src={assets.logo} alt="logo" className='h-9 invert opacity-80' /> */}

         <img src="/pencil-logo.png" alt="Edtech Logo" className="h-10 w-10 object-contain rounded-lg shadow" />
        </Link>
        <UserButton/>
    </div>
  )
}

export default Navbar