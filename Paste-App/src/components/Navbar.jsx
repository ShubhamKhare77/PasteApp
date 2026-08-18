import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex flex-row gap-4 align-middle justify-evenly py-4 border-b border-gray-200">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `px-4 py-2 rounded-2xl ${isActive ? 'bg-blue-500 text-white' : 'text-blue-500 hover:bg-blue-100'}`
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/pastes"
        className={({ isActive }) =>
          `px-4 py-2 rounded-2xl ${isActive ? 'bg-blue-500 text-white' : 'text-blue-500 hover:bg-blue-100'}`
        }
      >
        Pastes
      </NavLink>
    </div>
  )
}

export default Navbar
