import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
        <h3>Code With Kartik</h3>
        <div>
          <Link to='/Home'>Home</Link>
          <Link to='/Contact'>Contact</Link>
          <Link to='/About'>About</Link>
        </div>
      </div>
  )
}

export default Navbar
