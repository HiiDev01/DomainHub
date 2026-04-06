import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "../styles/Navbar.css"

const Navbar = () => {
    const [isOpen, SetIsOpen] = useState(false)

    const hamburgerClick = () =>{
        SetIsOpen(prev => !prev)
    } 
    const lists = [
        {name: "Home", path: "/"},
        {name: "how it works", path: "/howitworks"},
        {name: "about", path: "/about"},
        {name: "service", path: "service"}
    ]
  return (
    <div className='NavContainer'>
        <div className="logo">
            <h1><span>B</span>HUB</h1>
        </div>
        <div className={`navbar ${isOpen ? "active" : ""}`}>
            <ul>
                {lists.map((list, i) => (
                    <Link key={i} path={lists.path}>
                        <li>
                            {list.name}
                        </li>
                    </Link>
                ))}
            </ul>
            <div className="auth">
                <Link to="/user-signup">Register</Link>
                <Link to="/user-signin">Login</Link>
            </div>
        </div>
        <div className={`hamburger  ${isOpen ? "active" : ""}`} onClick={hamburgerClick}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
        </div>
    </div>
  )
}

export default Navbar
