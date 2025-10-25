import React from 'react'
import "./Hero-Nav.css"
import { Link, useNavigate, NavLink } from 'react-router-dom'

function HeroNav() {

    const navigate = useNavigate()

    return (
        <div id='navbar' className="text-gray-600 body-font pt-20">
            <Link to="/" onClick={() => scrollTo(0, 0)}>
                <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0" id='home'>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor"
                        strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full"
                        viewBox="0 0 24 24">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                    </svg>
                    <span className="ml-3 text-xl text-white cursor-pointer" id='name'>GTR - Hostel</span>
                </a>
            </Link>
            <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center text-white" id='nav-menu'>
                <NavLink to="/" onClick={() => scrollTo(0, 0)}><p className="mr-5 cursor-pointer text-white" >Home</p></NavLink>
                <NavLink to="/about" onClick={() => scrollTo(0, 0)}><p className="mr-5 cursor-pointer text-white" >About</p></NavLink>
                <NavLink to="/rooms" onClick={() => scrollTo(0, 0)}><p className="mr-5 cursor-pointer text-white">Book Rooms</p></NavLink>
                <NavLink to="/facilities" onClick={() => scrollTo(0, 0)}> <p className="mr-5 cursor-pointer text-white" >Facilities</p></NavLink>
                <NavLink to="/contact" onClick={() => scrollTo(0, 0)}><p className="mr-5 cursor-pointer text-white" >Contact</p></NavLink>
            </nav>
            <Link to="/login">
                <button className="inline-flex items-center bg-gray-100 border-0 py-1 px-3
        focus:outline-none hover:bg-gray-300 rounded text-base mt-4 md:mt-0 cursor-pointer">
                    Login
                    <svg fill="none" stroke="currentColor" strokeLinecap="round"
                        strokeLinejoin="round" strokeWidth="2"
                        className="w-4 h-4 ml-1" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7"></path>
                    </svg>
                </button>
            </Link>

        </div>
    )
}

export default HeroNav
