// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import Navbar from './Components/Navbar/Navbar'
// import Featured from './Components/Fearured/Featured'
// import About from './Components/About/About'
// import Facilities from './Components/Facilities/Facilities'
// import Contact from './Components/Contact/Contact'
// import Footer from './Components/Footer/Footer'
// import Room1 from './Components/Rooms/Room1'
// import Room2 from './Components/Rooms/Room2'
// import Room3 from './Components/Rooms/Room3'
// import Room4 from './Components/Rooms/Room4'
// import HeroNav from './Components/Hero-Nav/Hero-Nav'
// import Pay1 from './Components/Pay/Pay1'
// import Pay2 from './Components/Pay/pay2'
// import Pay3 from './Components/Pay/Pay3'
// import Pay4 from './Components/Pay/Pay4'
// import Login from './Components/Login/Login'
// import { onAuthStateChanged } from 'firebase/auth' 
// import { auth } from './firebase'
// // import {ToastContainer, toast} from "react-toastify"
// // import "react-toastify/dist/ReactToastify.css"
// import { useEffect } from 'react'
// import { useNavigate } from "react-router-dom"


// function App() {

//   const navigate = useNavigate()

//   useEffect(()=>{
//     onAuthStateChanged(auth, async(user) => {
//       if (user){
//         console.log("Loged In");
//         navigate("/")
//       }else{
//         console.log("Log Out");
//         navigate("/login")
//       }
//     })
//   },[])

//   return (
//     <>
//       <HeroNav />

//       <Routes>
//         {/* ✅ Home Page - shows all sections */}
//         <Route path="/" element={
//           <>
//             <Navbar />  {/* Hero Image */}
//             <Featured />
//             <About />
//             <Facilities />
//             <Contact />
//           </>
//         } />

//         {/* ✅ Room page - only shows Room1 */}

//         <Route path="/room1" element={<Room1 />} />
//         <Route path="/room2" element={<Room2 />} />
//         <Route path="/room3" element={<Room3 />} />
//         <Route path="/room4" element={<Room4 />} />

//         {/* ✅ click pages - only shows these */}

//         <Route path="/rooms" element={<Featured />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/facilities" element={<Facilities />} />
//         <Route path="/contact" element={<Contact />} />

//         {/* ✅ click to pay - only shows pay page */}
        
//         <Route path='/pay1' element={<Pay1/>}/>
//         <Route path='/pay2' element={<Pay2/>}/>
//         <Route path='/pay3' element={<Pay3/>}/>
//         <Route path='/pay4' element={<Pay4/>}/>

//         {/* Login */}

//         <Route path='/login' element={<Login/>}/>

//       </Routes>

//       <Footer />

//       {/* <Login/> */}
//     </>
//   )
// }

// export default App



import React, { useEffect, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Featured from './Components/Fearured/Featured'
import About from './Components/About/About'
import Facilities from './Components/Facilities/Facilities'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Room1 from './Components/Rooms/Room1'
import Room2 from './Components/Rooms/Room2'
import Room3 from './Components/Rooms/Room3'
import Room4 from './Components/Rooms/Room4'
import HeroNav from './Components/Hero-Nav/Hero-Nav'
import Pay1 from './Components/Pay/Pay1'
import Pay2 from './Components/Pay/pay2'
import Pay3 from './Components/Pay/Pay3'
import Pay4 from './Components/Pay/Pay4'
import Login from './Components/Login/Login'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'

function App() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
      if (!currentUser) {
        navigate("/login")
      }
    })
    return () => unsubscribe()
  }, [navigate])

  if (loading) {
    return <p style={{textAlign : "center",fontSize : "32px", marginTop : "150px", fontWeight : "bold"}}>Loading...</p> // you can replace with spinner
  }

  return (
    <>
      {user ? (
        <>
          <HeroNav />
          <Routes>
            <Route path="/" element={
              <>
                <Navbar />
                <Featured />
                <About />
                <Facilities />
                <Contact />
              </>
            } />

            {/* ✅ Home Page - shows all sections */}

            <Route path="/room1" element={<Room1 />} />
            <Route path="/room2" element={<Room2 />} />
            <Route path="/room3" element={<Room3 />} />
            <Route path="/room4" element={<Room4 />} />

            {/* ✅ click pages - only shows these */}

            <Route path="/rooms" element={<Featured />} />
            <Route path="/about" element={<About />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/contact" element={<Contact />} />

             {/* ✅ click to pay - only shows pay page */}

            <Route path="/pay1" element={<Pay1 />} />
            <Route path="/pay2" element={<Pay2 />} />
            <Route path="/pay3" element={<Pay3 />} />
            <Route path="/pay4" element={<Pay4 />} />

            {/* prevent access to login when already logged in */}
            <Route path="/login" element={<p style={{textAlign : "center",fontSize : "32px", marginTop : "150px", marginBottom : "240px",fontWeight : "bold"}}>Already logged in</p>} />
          </Routes>
          <Footer />
        </>
      ) : (
        <Routes>
          {/* show only login if not logged in */}
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Login />} />
        </Routes>
      )}
    </>
  )
}

export default App
