import React from 'react'
import { NavLink } from 'react-router-dom'

const AfterLoginMenu = () => {
  return (
    <div className='login-menu'>
        <ul>
            <li>
                <NavLink to="/dashboard">Dashboard</NavLink>
            </li>
            <li>
                <NavLink to="/">Order History</NavLink>
            </li>
            <li>
                <NavLink to="/">Profile</NavLink>
            </li>
        </ul>
    </div>
  )
}

export default AfterLoginMenu