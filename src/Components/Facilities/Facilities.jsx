import React from 'react'
import wifi from "../../assets/wifi-user.png"
import mess from "../../assets/mess-user.png"
import cctv from "../../assets/cctv-user.png"
import laundry from "../../assets/laundry-user.png"
import stufy from "../../assets/study-hall.png"
import games from "../../assets/games-room.png"
import gym from "../../assets/gym.png"
import garden from "../../assets/garden.png"

function Facilities() {
  return (
    <section className="text-gray-600 body-font" id='facilities'>
    <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900 pt-15">Our Facilities</h1>
    <div className="h-1 w-10 bg-indigo-500 rounded" id='underline'></div>
    <p className='text-center mt-5 text-[13px] w-1/2 m-auto'>Everything you need for a comfortable and productive stay</p>
    <div className="container px-5 py-24 mx-auto">
      <div className="flex flex-wrap -m-4">
  
        {/* Card 1 */}
        <div className="p-4 md:w-1/3 transform transition-transform duration-[3000ms] hover:scale-105">
          <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
            <img
              className="lg:h-48 md:h-36 w-full object-cover object-center"
              src={wifi}
              alt="blog" 
            />
            <div className="p-6">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-4">High-speed Wi-Fi</h2>
              <p className="leading-relaxed text-[13px] mb-3">
              Reliable internet connection available in rooms, common areas, and study halls for uninterrupted learning.
              </p>
              <div className="flex items-center flex-wrap ">
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 md:w-1/3 transform transition-transform duration-[3000ms] hover:scale-105">
          <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
            <img
              className="lg:h-48 md:h-36 w-full object-cover object-center"
              src={mess}
              alt="blog" 
            />
            <div className="p-6">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-4">Mess & Dining Hall</h2>
              <p className="leading-relaxed text-[13px] mb-3">
              Nutritious and hygienic meals served three times a day with both vegetarian and non-vegetarian options.
              </p>
              <div className="flex items-center flex-wrap ">
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 md:w-1/3 transform transition-transform duration-[3000ms] hover:scale-105">
          <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
            <img
              className="lg:h-48 md:h-36 w-full object-cover object-center"
              src={stufy}
              alt="blog" 
            />
            <div className="p-6">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-4">Study Rooms</h2>
              <p className="leading-relaxed text-[13px] mb-3">
              Quiet, well-lit spaces dedicated to focused study sessions, equipped with desks and chairs.
              </p>
              <div className="flex items-center flex-wrap ">
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 md:w-1/3 transform transition-transform duration-[3000ms] hover:scale-105">
          <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
            <img
              className="lg:h-48 md:h-36 w-full object-cover object-center"
              src={cctv}
              alt="blog" 
            />
            <div className="p-6">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-4">24/7 Security</h2>
              <p className="leading-relaxed text-[13px] mb-3">
              Continuous CCTV surveillance and on-duty guards to ensure student safety around the clock.
              </p>
              <div className="flex items-center flex-wrap ">
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 md:w-1/3 transform transition-transform duration-[3000ms] hover:scale-105">
          <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
            <img
              className="lg:h-48 md:h-36 w-full object-cover object-center"
              src={laundry}
              alt="blog" 
            />
            <div className="p-6">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-4">Laundry Facilities</h2>
              <p className="leading-relaxed text-[13px] mb-3">
              Self-service washing machines and ironing stations for students’ convenience.
              </p>
              <div className="flex items-center flex-wrap ">
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 md:w-1/3 transform transition-transform duration-[3000ms] hover:scale-105">
          <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
            <img
              className="lg:h-48 md:h-36 w-full object-cover object-center"
              src={games}
              alt="blog" 
            />
            <div className="p-6">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-4">Indoor Recreation</h2>
              <p className="leading-relaxed text-[13px] mb-3">
              Games like table tennis, carrom, and chess for relaxation and leisure.
              </p>
              <div className="flex items-center flex-wrap ">
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
  
  )
}

export default Facilities
