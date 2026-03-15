import React from 'react'
import { Link } from 'react-router-dom'
import "./App.css"

const Navbar = () => {
  return (
    <div className='links'> 
        <Link to="/" className='link'>Home</Link>
        <Link to="/cart" className='link'>Cart</Link>
        <Link to="/menu" className='link'>Menu</Link>
        <Link to="/search" className='link'>search</Link>
    </div>
  )
}

export default Navbar