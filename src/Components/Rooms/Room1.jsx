import React, { useState } from 'react'
import room1 from "../../assets/roomImg1.png"
import room2 from "../../assets/roomImg2.png"
import room3 from "../../assets/roomImg3.png"
import room4 from "../../assets/roomImg4.png"
import "./Room1.css"
import star from "../../assets/starIconFilled.svg"
import star1 from "../../assets/starIconOutlined.svg"
import location from "../../assets/locationIcon.svg"
import home from "../../assets/homeIcon.svg"
import tick from "../../assets/badgeIcon.svg"
import locationfill from "../../assets/locationFilledIcon.svg"
import heart from "../../assets/heartIcon.svg"
import roomservices from "../../assets/roomServiceIcon.svg"
import mountain from "../../assets/mountainIcon.svg"
import pool from "../../assets/poolIcon.svg"
import { useNavigate } from "react-router-dom";


function Room1() {

    const [checkin, setckeckin] = useState("")
    const [checkout, setckeckot] = useState("")
    const [member, setmember] = useState("")

    const navigate = useNavigate();

    function btn(){
        const In = new Date(checkin);
        const out = new Date(checkout);
        if (out > In && member > 0){
            console.log("Valid");
            alert("Sucess !")
            setckeckin("")
            setckeckot("")
            setmember("")
            navigate("/pay1", {
                state: {
                  checkin,
                  checkout,
                  member
                }
              })
        }else{
            console.log("Not Valid");
            alert("Something went Wrong !")
            setckeckin("")
            setckeckot("")
            setmember("")
        }
    }
    
    

    return (
        <section className="text-gray-600 body-font">
            <h1 id='h1'>The Explorer's Dorm</h1>
            <p id='p'>Perfect for solo travelers looking to meet new friends.</p>
            <div id="rate-img">
                <img src={star} alt='gtr' id='rate' />
                <img src={star} alt='gtr' id='rate' />
                <img src={star} alt='gtr' id='rate' />
                <img src={star1} alt='gtr' id='rate' />
                <img src={star1} alt='gtr' id='rate' />
                <p>100+ reviews</p>
            </div>
            <p id='loc'><img src={location} alt='gtr' id='rate' /> RK VALLEY, Groung Floor.</p>
            <div id="icons">
                <div id="icon">
                    <img src={roomservices} alt='gtr'/>
                    <p>Free Mess</p>
                </div>
                <div id="icon">
                    <img src={mountain} alt='gtr'/>
                    <p>Mountain View</p>
                </div>
                <div id="icon">
                    <img src={pool} alt='gtr'/>
                    <p>Pool Acess</p>
                </div>
            </div>
            <div className="container px-5 pt-24 pb-15 mx-auto flex flex-wrap">
                <div className="flex flex-wrap md:-m-2 -m-1">
                    <div className="flex flex-wrap w-1/2">
                        <div className="md:p-2 p-1 w-1/2">
                            <img
                                alt="gallery"
                                className="w-full object-cover h-full object-center block"
                                src={room1}
                            />
                        </div>
                        <div className="md:p-2 p-1 w-1/2">
                            <img
                                alt="gallery"
                                className="w-full object-cover h-full object-center block"
                                src={room2}
                            />
                        </div>
                        <div className="md:p-2 p-1 w-full">
                            <img
                                alt="gallery"
                                className="w-full h-full object-cover object-center block"
                                src={room3}
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap w-1/2">
                        <div className="md:p-2 p-1 w-full">
                            <img
                                alt="gallery"
                                className="w-full h-full object-cover object-center block"
                                src={room4}
                            />
                        </div>
                        <div className="md:p-2 p-1 w-1/2">
                            <img
                                alt="gallery"
                                className="w-full object-cover h-full object-center block"
                                src={room1}
                            />
                        </div>
                        <div className="md:p-2 p-1 w-1/2">
                            <img
                                alt="gallery"
                                className="w-full object-cover h-full object-center block"
                                src={room2}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div id="lux">
                    <h2>Experience Luxury Hostel's Never Before</h2>
                    <h3>$399/night</h3>
                </div>
                <div id="books">
                    <div id="book">
                    <p>Check-in</p>
                    <input type='date' value={checkin} onChange={(e)=>setckeckin(e.target.value)} />
                    </div>
                    <div id="book">
                    <p>Check-out</p>
                    <input type='date' value={checkout} onChange={(e)=>setckeckot(e.target.value)} />
                    </div>
                   <div id="book">
                   <p>Members</p>
                   <input type='number' value={member} onChange={(e)=>setmember(e.target.value)} />
                   </div>
                   <div id="buttton">
                   <button onClick={btn}>Book !</button>
                   </div>
                </div>
                <div id="facis">
                    <div id="faci">
                        <img src={home} alt='gtr'/>
                        <p>Clean & Safe Stay</p>
                    </div>
                    <p id='sub-p'>A well-maintained and hygienic space for you.</p>
                    <div id="faci">
                        <img src={tick} alt='gtr'/>
                        <p>Enhanced Cleaning</p>
                    </div>
                    <p id='sub-p'>This host follws Staybond's strict cleaning standards.</p>
                    <div id="faci">
                        <img src={locationfill} alt='gtr'/>
                        <p>Excellent Location</p>
                    </div>
                    <p id='sub-p'>90% of hostollers rated the 5.5 stars.</p>
                    <div id="faci">
                        <img src={heart} alt='gtr'/>
                        <p>Smooth Check-in</p>
                    </div>
                    <p id='sub-p'>100% of hostollers gave check-in a 5-star rating.</p>
                </div>
        </section>

    )
}

export default Room1
