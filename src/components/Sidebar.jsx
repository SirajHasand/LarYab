import React from 'react'
import AppNav from "./AppNav"
import logo from '/logo.jpg';
import { Outlet } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
function Sidebar() {
  return (
    
    <div className=' w-2/3 bg-gray-700 flex flex-col items-center h-[calc(100vh]'>
      <NavLink to='/' className="text-shadow-green-500 left-10 absolute">Back</NavLink>
     <div className='flex mt-10 '><img src={logo} alt="" className='w-10 h-10 md:w-15 md:h-15 lg:w-20 lg:h-20 rounded-full  ' /> 
     <p className='text-md md:text-2xl lg:text-3xl font-bold mt-4 ml-4  '>LarYab</p></div>
      <AppNav/>
      <Outlet/>
      <footer className='mt-auto mb-3 text-gray-400 text-xs'>
        <p>&copy; Copyright {new Date().getFullYear()} by 
        LarYab Inc.</p>
      </footer>
      
    </div>
  )
}

export default Sidebar
