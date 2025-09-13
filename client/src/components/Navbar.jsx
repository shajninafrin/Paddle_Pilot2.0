import React, { useState } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { assets, menuLinks } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Navbar = () => {

  const {setShowLogin, user, logout, isOwner, axios, setIsOwner} =
  useAppContext()

  const location = useLocation()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 
        xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${
        location.pathname === '/' && 'bg-light'}`} >
      <Link to='/'>
        <img src={assets.cycle2} alt='cycle1' className='h-8' />
      </Link>

      <div
        className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor 
            right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 
            sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 
          ${location.pathname === '/' ? 'bg-light' : 'bg-amber-200'} 
          ${open ? 'max-sm:translate-x-0' : 'max-sm:translate-x-full'
        }`}
      >
        {menuLinks.map((link, index) => (
          <Link key={index} to={link.path}>
            {link.name}
          </Link>
        ))}
       

        <div className='flex max-sm:flex-col items-start sm:items-center gap-4'>
            <button onDoubleClick={()=>navigate('/owner')} className="cursor-pointer">Dashboard</button>


            <button onDoubleClick={()=> { user ? logout() : setShowLogin(true)}} className="cursor-pointer px-8 py-2 bg-[--color-primary-dull] 
             hover:bg-primary-dull transition-all text-color-primary rounded-lg">{user ? 'Logout' : 'Login' }</button>
        </div>

        <div className="bg-[--color-primary-dull] rounded-md p-1" style={{ backgroundColor: 'var(--color-primary-dull)' }}>
            <input type="text" className= "text-center py-1.5 w-full font-bold bg-[--color-primary-dull] outline-none placeholder-white text-white"
             placeholder="Search Cycles" style={{'--color-primary-dull': '#042929'}} />

        </div>
      </div>
      <button className="sm-hidden cursor-pointer" aria-label="Menu" onClick={() => setOpen(!open)}>
      <img src={open ? assets.close : assets.menu} alt="menu" className="w-6 h-6" />

      </button>

      {/* av
      oided icon entry code here dont forget to add later Esha */}
        


    </div>
  )
}

export default Navbar
