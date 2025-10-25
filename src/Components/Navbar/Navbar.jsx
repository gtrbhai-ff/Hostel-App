import React from 'react'
import Hero from '../Hero/Hero'
import "./Navbar.css"

function Navbar() {

    return (
        <div className="relative" id='home'>
            {/* Navbar */}
            <header className="absolute top-0 left-0 w-full z-10 bg-transparent">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                    <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0" id='home'>
                    </a>
                </div>
            </header>

            <Hero />


            <p className="title">
                Find Your Perfect Student Hostel<br />
                Book Easily, Live Comfortably
            </p>
            <p className='sub-title'>Discover affordable, safe, and student-friendly hostels near your campus. Book in minutes and start your journey stress-free.</p>

            <a href="#rooms"><button className='btn'>Explore Now !</button></a>


        </div>
    )
}

export default Navbar
