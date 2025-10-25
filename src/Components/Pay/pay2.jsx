import React, { useState } from 'react'
import { useLocation, useNavigate } from "react-router-dom";

function Pay2() {

    const location = useLocation();
    const { checkin, checkout, member } = location.state || {};

    const navigate = useNavigate()

    const users = member
    console.log(users);
    
    

    function paybtn(){
        alert("Payment successful! Your booking has been confirmed.")
        navigate("/")
        {scrollTo(0,0)}
        
        // console.log(member)
    }

    return (
        <section className="text-gray-600 body-font overflow-hidden">
            <div className="container px-5 py-24 mx-auto">
                <div className="flex flex-col text-center w-full mb-20">
                    <h1 className="sm:text-4xl text-3xl font-medium title-font mb-2 text-gray-900">Pricing</h1>
                    <div className="h-1 w-20 bg-indigo-500 rounded" id='underline'></div>
                    <p className="lg:w-1/2 mx-auto leading-relaxed text-base text-gray-500 text-[13px] mt-5">
                        Our pricing is simple and transparent, tailored for students and professionals alike.
                        Choose a plan that matches your needs without worrying about hidden costs.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="flex flex-wrap -m-4">

                    {/* START Plan */}
                    <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
                        <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col relative overflow-hidden">
                            <h2 className="text-sm tracking-widest title-font mb-1 font-medium">A/C</h2>
                            <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                                <span>${399*users}</span>
                                <span className="text-lg ml-1 font-normal text-gray-500">/mo</span>
                            </h1>
                            <p className="flex items-center text-gray-600 mb-2">
                                <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                                    ✓
                                </span>Fully air-conditioned rooms
                            </p>
                            <p className="flex items-center text-gray-600 mb-2">
                                <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                                    ✓
                                </span>24/7 power backup
                            </p>
                            <p className="flex items-center text-gray-600 mb-6">
                                <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                                    ✓
                                </span>Ideal for students
                            </p>
                            <button onClick={paybtn} className="flex items-center mt-auto text-white bg-gray-400 border-0 py-2 px-4 w-full focus:outline-none hover:bg-gray-500 rounded">
                                Pay →
                            </button>
                        </div>
                    </div>

                    {/* PRO Plan */}
                    <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
                        <div className="h-full p-6 rounded-lg border-2 border-indigo-500 flex flex-col relative overflow-hidden">
                            <span className="bg-indigo-500 text-white px-3 py-1 tracking-widest text-xs absolute right-0 top-0 rounded-bl">POPULAR</span>
                            <h2 className="text-sm tracking-widest title-font mb-1 font-medium">Non A/C</h2>
                            <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                                <span>${389*users}</span>
                                <span className="text-lg ml-1 font-normal text-gray-500">/mo</span>
                            </h1>
                            <p className="flex items-center text-gray-600 mb-2">✓ Budget-friendly</p>
                            <p className="flex items-center text-gray-600 mb-2">✓ Spacious rooms</p>
                            <p className="flex items-center text-gray-600 mb-6">✓ Good ventilation</p>
                            <button onClick={paybtn} className="flex items-center mt-auto text-white bg-indigo-500 border-0 py-2 px-4 w-full focus:outline-none hover:bg-indigo-600 rounded">
                                Pay →
                            </button>
                        </div>
                    </div>

                    {/* BUSINESS Plan */}
                    <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
                        <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col relative overflow-hidden">
                            <h2 className="text-sm tracking-widest title-font mb-1 font-medium">Single</h2>
                            <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                                <span>${379*users}</span>
                                <span className="text-lg ml-1 font-normal text-gray-500">/mo</span>
                            </h1>
                            <p className="flex items-center text-gray-600 mb-2">✓ Complete privacy</p>
                            <p className="flex items-center text-gray-600 mb-2">✓ Attached cupboard</p>
                            <p className="flex items-center text-gray-600 mb-6">✓ Personal storage</p>
                            <button onClick={paybtn} className="flex items-center mt-auto text-white bg-gray-400 border-0 py-2 px-4 w-full focus:outline-none hover:bg-gray-500 rounded">
                                Pay →
                            </button>
                        </div>
                    </div>

                    {/* SPECIAL Plan */}
                    <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
                        <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col relative overflow-hidden">
                            <h2 className="text-sm tracking-widest title-font mb-1 font-medium">Double</h2>
                            <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                                <span>${369*users}</span>
                                <span className="text-lg ml-1 font-normal text-gray-500">/mo</span>
                            </h1>
                            <p className="flex items-center text-gray-600 mb-2">✓ Shared with one roommate</p>
                            <p className="flex items-center text-gray-600 mb-2">✓ Separate beds</p>
                            <p className="flex items-center text-gray-600 mb-6">✓ Great for building friendships</p>
                            <button onClick={paybtn} className="flex items-center mt-auto text-white bg-gray-400 border-0 py-2 px-4 w-full focus:outline-none hover:bg-gray-500 rounded">
                                Pay →
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>

    )
}

export default Pay2
