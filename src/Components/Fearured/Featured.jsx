import React from 'react'
import "./Featured.css"
import room1 from "../../assets/roomImg1.png"
import room2 from "../../assets/roomImg2.png"
import room3 from "../../assets/roomImg3.png"
import room4 from "../../assets/roomImg4.png"
import star from "../../assets/starIconFilled.svg"
import { Link } from 'react-router-dom'

function Featured() {
    return (
        <section className="text-gray-600 body-font" id='rooms'>
            <div className="container px-5 py-24 mx-auto" >
                <div className="flex flex-wrap w-full mb-20" id='rooms'>
                    <div className=" w-full mb-6 lg:mb-0">
                        <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900" id='title'>
                            Explore Our Rooms
                        </h1>
                        <div className="h-1 w-20 bg-indigo-500 rounded" id='underline'></div>
                    </div>
                    <div id='sub-title'>
                        <p className='text-gray-500'>
                            Find the perfect place to rest after your adventures.
                            From shared dorms to private retreats,
                            each room is clean, comfy, and budget-friendly.
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap -m-4">
                    <div className="xl:w-1/4 md:w-1/2 p-4" id='container'>
                        <div className="bg-gray-100 p-6 rounded-lg">
                            <Link to="/room1" onClick={()=>scrollTo(0,0)}>
                                <img
                                    className="h-40 rounded w-full object-cover object-center mb-6"
                                    src={room1}
                                    alt="content" id='room'
                                />
                            </Link>
                            <div id="title-star">
                                <h2 className="text-lg text-gray-900 font-medium title-font mb-4">The Explorer's Dorm</h2>
                                <p> <img src={star} alt='gtr' /> 4.5</p>
                            </div>
                            <p className="leading-relaxed text-base" id='hostel-dis'>
                                Perfect for solo travelers looking to meet new friends.
                            </p>
                            <div id="btn">
                                <p id='price'>$349/<span>month</span></p>
                                <Link to="/room1"><button>Book Now</button></Link>
                            </div>
                        </div>
                    </div>
                    <div className="xl:w-1/4 md:w-1/2 p-4" id='container'>
                        <div className="bg-gray-100 p-6 rounded-lg">
                            <Link to="/room2" onClick={()=>scrollTo(0,0)}>
                                <img
                                    className="h-40 rounded w-full object-cover object-center mb-6"
                                    src={room2}
                                    alt="content" id='room'
                                />
                            </Link>
                            <div id="title-star">
                                <h2 className="text-lg text-gray-900 font-medium title-font mb-4">The Student's Haven</h2>
                                <p> <img src={star} alt='gtr' /> 4.3</p>
                            </div>
                            <p className="leading-relaxed text-base" id='hostel-dis'>
                                Cozy shared or twin rooms with study desks, free Wi-Fi.
                            </p>
                            <div id="btn">
                                <p id='price'>$399/<span>month</span></p>
                                <Link to="/room2"><button>Book Now</button></Link>
                            </div>
                        </div>
                    </div>
                    <div className="xl:w-1/4 md:w-1/2 p-4" id='container'>
                        <div className="bg-gray-100 p-6 rounded-lg">
                            <Link to="/room3" onClick={()=>scrollTo(0,0)}>
                                <img
                                    className="h-40 rounded w-full object-cover object-center mb-6"
                                    src={room3}
                                    alt="content" id='room'
                                />
                            </Link>
                            <div id="title-star">
                                <h2 className="text-lg text-gray-900 font-medium title-font mb-4">The Comfort Pod</h2>
                                <p> <img src={star} alt='gtr' /> 4.4</p>
                            </div>
                            <p className="leading-relaxed text-base" id='hostel-dis'>
                                Private room with an attached bathroom, plush bedding.
                            </p>
                            <div id="btn">
                                <p id='price'>$339/<span>month</span></p>
                                <Link to="/room3"><button>Book Now</button></Link>
                            </div>
                        </div>
                    </div>
                    <div className="xl:w-1/4 md:w-1/2 p-4" id='container'>
                        <div className="bg-gray-100 p-6 rounded-lg" >
                            <Link to="/room4" onClick={()=>scrollTo(0,0)}>
                                <img
                                    className="h-40 rounded w-full object-cover object-center mb-6"
                                    src={room4}
                                    alt="content" id='room'
                                />
                            </Link>
                            <div id="title-star">
                                <h2 className="text-lg text-gray-900 font-medium title-font mb-4">The Traveler's Suite</h2>
                                <p> <img src={star} alt='gtr' /> 4.5</p>
                            </div>
                            <p className="leading-relaxed text-base" id='hostel-dis'>
                                Compact private pods with soft lighting, charging ports.
                            </p>
                            <div id="btn">
                                <p id='price'>$369/<span>month</span></p>
                                <Link to="/room4"><button>Book Now</button></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Featured
