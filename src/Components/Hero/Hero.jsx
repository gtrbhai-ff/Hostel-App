import React from 'react'
import heroImage from "../../assets/heroImage.png"
import "./Hero.css"

function Hero() {
    return (
        <div className="hero">
            <img src={heroImage} alt='gtr'/>
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black/70 to-transparent"></div>
            <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-black/70 to-transparent"></div>
        </div>
    )
}

export default Hero
