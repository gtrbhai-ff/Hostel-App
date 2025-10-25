// // import React, { useState } from 'react'
// // import image from "../../assets/regImage.png"
// // import "./Login.css"
// // import { login, signup } from '../../firebase'
// // import { useNavigate } from 'react-router-dom'


// // function Login() {

// //     const [state, setstate] = useState("Sign In")
// //     const [name, setname] = useState("")
// //     const [email, setemail] = useState("")
// //     const [password, setpassword] = useState("")

// //     const navigate = useNavigate()

// //     // function btnstste(){
// //     //     if (state==="Sign In"){
// //     //         setstate("Sign Up")
// //     //     }else{
// //     //         setstate("Sign In")
// //     //     }
// //     // }

// //     const user_auth_btn = async (e) => {
// //     e.preventDefault()
// //     // setloading(true)
// //     if (state === "Sign In") {
// //       await login(email, password)
// //       navigate("/")
// //     }
// //     else {
// //       await signup(name, email, password)
// //     }
// //     // setloading(false)
// //   }


// //     return (
// //         <div className="login">
// //             <h1>{state}</h1>
// //             <form>
// //                 {state === "Sign In" ? <></> : <><p>Name</p>
// //                 <input type='text'placeholder='Enter name' 
// //                 value={name} onChange={(e)=>{setname(e.target.value)}}/></>
// //                 }
// //                 <p>Email</p>
// //                 <input type='email' placeholder='Enter email'
// //                  value={email} onChange={(e)=>{setemail(e.target.value)}}/>
// //                 <p>Password</p>
// //                 <input type='password' placeholder='Enter password'
// //                  value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
// //             </form>
// //             <button  onClick={user_auth_btn} type='submit'>{state}</button>
// //             {state === "Sign In" ? <p className='acc'>Do you have no account ? <span onClick={() => { setstate("Sign Up") }}>Sign Up</span></p> : 
// //             <p className='acc'>Do you have account ? <span onClick={() => { setstate("Sign In") }}>Sign In</span></p> }
// //         </div>

// //     )
// // }

// // export default Login

// import React, { useState } from 'react'
// import image from "../../assets/regImage.png"
// import "./Login.css"
// import { login, signup } from '../../firebase'
// import { useNavigate } from 'react-router-dom'

// function Login() {
//   const [state, setstate] = useState("Sign In")
//   const [name, setname] = useState("")
//   const [email, setemail] = useState("")
//   const [password, setpassword] = useState("")

//   const navigate = useNavigate()

//   const user_auth_btn = async (e) => {
//     e.preventDefault()

//     console.log("Auth Attempt:", { state, name, email, password })

//     if (!email || !email.includes("@")) {
//       alert("Please enter a valid email")
//       return
//     }
//     if (!password || password.length < 6) {
//       alert("Password must be at least 6 characters")
//       return
//     }

//     if (state === "Sign In") {
//       await login(email, password)
//       navigate("/")
//     } else {
//       await signup(name, email, password)
//       navigate("/")
//     }
//   }

//   return (
//     <div className="login">
//       <h1>{state}</h1>
//       <form onSubmit={user_auth_btn}>
//         {state === "Sign In" ? null : (
//           <>
//             <p>Name</p>
//             <input
//               type="text"
//               placeholder="Enter name"
//               value={name}
//               onChange={(e) => setname(e.target.value)}
//             />
//           </>
//         )}
//         <p>Email</p>
//         <input
//           type="email"
//           placeholder="Enter email"
//           value={email}
//           onChange={(e) => setemail(e.target.value)}
//         />
//         <p>Password</p>
//         <input
//           type="password"
//           placeholder="Enter password"
//           value={password}
//           onChange={(e) => setpassword(e.target.value)}
//         />
//         <button type="submit">{state}</button>
//       </form>

//       {state === "Sign In" ? (
//         <p className="acc">
//           Do you have no account ?{" "}
//           <span onClick={() => setstate("Sign Up")}>Sign Up</span>
//         </p>
//       ) : (
//         <p className="acc">
//           Do you have account ?{" "}
//           <span onClick={() => setstate("Sign In")}>Sign In</span>
//         </p>
//       )}
//     </div>
//   )
// }

// export default Login



import React, { useState } from 'react'
import './Login.css'
// import logo from "../../assets/logo.png"
import { login, signup } from '../../firebase'
import loading_spinner from "../../assets/netflix_spinner.gif"

function Login() {

  const [signstate, setsignstate] = useState("Sign In");
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [loading, setloading] = useState(false)

  const user_auth_btn = async (e) => {
    e.preventDefault()
    setloading(true)
    if (signstate === "Sign In") {
      await login(email, password)
    }
    else {
      await signup(name, email, password)
    }
    setloading(false)
  }

  return (

      loading ? <div className="spinner-overlay">
      <div className="spinner" />
    </div> :

    <div className='login'>
      <div className="login-form">
        <h1>{signstate}</h1>
        <form>
          {signstate === "Sign Up"
            ? <input
              type="text"
              onChange={(e) => { setname(e.target.value) }}
              value={name}
              placeholder='Your Name'
            />
            : <></>
          }
          <input type="email" placeholder='Email' onChange={(e) => { setemail(e.target.value) }} value={email} />
          <input type="password" placeholder='Password' onChange={(e) => { setpassword(e.target.value) }} value={password} />
          <button onClick={user_auth_btn} type='submit'>{signstate}</button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember me</label>
            </div>

            <p>Need help ?</p>

          </div>

        </form>

        <div className="form-switch">
          {signstate === "Sign In" ? <p>New to GTR-Hostel ? <span onClick={() => { setsignstate("Sign Up") }}>Sign Up Now</span></p>
            : <p>Alredy have account ? <span onClick={() => { setsignstate("Sign In") }}>Sign In Now</span></p>}
        </div>

      </div>
    </div>
  )
}

export default Login

