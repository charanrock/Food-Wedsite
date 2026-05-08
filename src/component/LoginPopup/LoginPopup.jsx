// import React, { useState } from 'react'
// import './LoginPopup.css'
// import { assets } from '../../assets/assets'
// const LoginPopup = ({setShowLogin}) => {
//     const [currState, setCurrState] = useState("Login")
//     return (
//         <div className='login-popup'>
//             <form className="login-popup-container">
//                 <div className="login-popup-title">
//                     <h2>{currState}</h2>
//                     <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
//                 </div>
//                 <div className="login-popup-inputs">
//                     {currState === "Login" ? <></> : <input type="text" placeholder='your name' required />
//                     }
//                     <input type="email" placeholder='your email' required />
//                     <input type="password" placeholder='password' required />
//                 </div>
//                 <button>{currState === "Sign Up" ? "Create account" : "Login"}</button>
//                 <div className="login-popup-condition">
//                     <input type="checkbox" required />
//                     <p>By continuing, i agree to the terms of use & privacy policy</p>
//                 </div>
//                 {currState === "Login" ? <p>Create a new account?<span onClick={()=>setCurrState("Sign Up")}>Click here</span></p>
//                     : <p>Already have an account? <span onClick={()=>setCurrState("Login")}>Login here</span ></p>}
//             </form>
//         </div>
//     )
// }

// export default LoginPopup
import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'

const LoginPopup = ({ setShowLogin }) => {

    const [currState, setCurrState] = useState("Login")

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    // Handle input change
    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData((prev) => ({ ...prev, [name]: value }))
    }

    // Handle form submit
    const onSubmitHandler = async (event) => {
        event.preventDefault()

        const url = "http://localhost:3001/users"

        try {
            // SIGN UP
            if (currState === "Sign Up") {

                // Get existing users
                const res = await fetch(url)
                const users = await res.json()

                // Check if email exists
                const userExists = users.find(u => u.email === data.email)

                if (userExists) {
                    alert("User already exists!")
                    return
                }

                // Add new user
                await fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                })

                alert("Account Created Successfully 🎉")
                setCurrState("Login")

            }
            // LOGIN
            else {

                const res = await fetch(url)
                const users = await res.json()

                const user = users.find(
                    u => u.email === data.email && u.password === data.password
                )

                if (user) {
                    alert("Login Successful ✅");

                    localStorage.setItem("isLoggedIn", "true");
                    localStorage.setItem("user", JSON.stringify(user));

                    setShowLogin(false);
                    window.location.reload(); // refresh navbar
                }
            }

        } catch (error) {
            console.error(error)
            alert("Something went wrong!")
        }
    }

    return (
        <div className='login-popup'>
            <form onSubmit={onSubmitHandler} className="login-popup-container">

                {/* TITLE */}
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img
                        onClick={() => setShowLogin(false)}
                        src={assets.cross_icon}
                        alt="close"
                    />
                </div>

                {/* INPUTS */}
                <div className="login-popup-inputs">

                    {currState === "Sign Up" && (
                        <input
                            type="text"
                            name="name"
                            placeholder='Your name'
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />
                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder='Your email'
                        value={data.email}
                        onChange={onChangeHandler}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder='Password'
                        value={data.password}
                        onChange={onChangeHandler}
                        required
                    />
                </div>

                {/* BUTTON */}
                <button type="submit">
                    {currState === "Sign Up" ? "Create Account" : "Login"}
                </button>

                {/* TERMS */}
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, I agree to the terms of use & privacy policy</p>
                </div>

                {/* SWITCH */}
                {currState === "Login" ? (
                    <p>
                        Create a new account?
                        <span onClick={() => setCurrState("Sign Up")}> Click here</span>
                    </p>
                ) : (
                    <p>
                        Already have an account?
                        <span onClick={() => setCurrState("Login")}> Login here</span>
                    </p>
                )}

            </form>
        </div>
    )
}

export default LoginPopup