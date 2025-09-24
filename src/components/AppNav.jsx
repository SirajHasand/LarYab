import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function AppNav() {
  const[active,setActive]= useState("cities");
  function ActiveCities(){
    setActive("cities");
  }
  function ActiveCountries(){
    setActive("countries");
  }
  return (
      <nav className='w-full flex justify-around p-3 mt-2'>
      <ul className='flex  rounded-sm bg-gray-800 '>
        <li className={`rounded-sm py-0.5 px-3 ${active === "cities" ? "bg-gray-400" : "bg-gray-800"}`}>
          <NavLink onClick={ActiveCities} to='cities'>Cities</NavLink>
        </li>
        <li className={`rounded-sm py-0.5 px-3 ${active === "countries" ? "bg-gray-400" : "bg-gray-800"}`} >
          <NavLink onClick={ActiveCountries} to="countries">Countries</NavLink>
        </li>
  
      </ul>

      </nav>
  )
}
