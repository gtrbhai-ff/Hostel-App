import React from 'react'
import about_img from "../../assets/roomImg1.png"

function About() {
    return (
        <section className="text-gray-600 body-font" id='about'>
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900 pt-15">About Us</h1>
            <div className="h-1 w-10 bg-indigo-500 rounded" id='underline'></div>
            <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
                <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
                    <img
                        className="object-cover object-center rounded"
                        alt="hero"
                        src={about_img}
                    />
                </div>
                <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
                    <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900 pb-10">
                    Welcome to RK VALLEY - Your Campus Home
                    </h1>
                    <p className="mb-8 leading-relaxed text-[14px]">
                    Our 4-floor hostel offers a safe, friendly, and vibrant living space for students of RK VALLEY. Designed to balance comfort and community, it's just a few steps away from your classrooms and campus facilities.
                    </p>
                    <p className="title-font  text-[15px] mb-4 font-medium text-gray-600">•  Established in year - 2008</p>
                    <p className="title-font text-[15px] mb-4 font-medium text-gray-600">•  Capacity: 100+ students across 4 floors</p>
                    <p className="title-font  text-[15px] mb-4 font-medium text-gray-600">•  Rated ★★★★☆ by 95% of our residents</p>
                    {/* <div className="flex justify-center">
                        <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
                            Button
                        </button>
                        <button className="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">
                            Button
                        </button>
                    </div> */}
                </div>
            </div>
        </section>

    )
}

export default About
