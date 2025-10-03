import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch} from "react-redux";
import { setCredentials } from "../../app/AuthSlice/AuthSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
    const [user , setUser] = useState({
        email:null,
        password:null,
    })
    const submitLogin = (e) => {
       const name = e.target.name
       const value = e.target.value

       setUser({
        ...user, 
        [name]:value
       })
    }
    const handleSubmit= async (e)=>{
        e.preventDefault();
        console.log(user)
        try {
          const response = await fetch('http://localhost:5001/login',{
          method: "POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(user)
        })
        console.log(response)
        const data = await response.json()
        console.log(data);
        if(response.ok){
          dispatch(setCredentials({token: data.token}))
          alert("login succesful")
          navigate('/')
        }
        else{
          alert("invalid email adress or password , enter you correct email adress or password")
        }
        } catch (error) {
          console.log("login",error)
        }
        

    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex w-full max-w-5xl rounded-2xl shadow-lg overflow-hidden">
        
        {/* Left: Anime Image (replace with your own) */}
        <div className="w-1/2 hidden md:block">
          <img
            src="https://i.ytimg.com/vi/JzRQf_rp8Kw/maxresdefault.jpg"
            alt="Anime background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Login Form */}
        <div className="w-full md:w-1/2 bg-white p-10">
          <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
            Welcome Back
          </h2>
          <form onSubmit={handleSubmit} method="post" className="space-y-5">
            
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                required
                value={user.email}
                onChange={submitLogin}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
               required
               value={user.password}
               onChange={submitLogin}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-orange-500 py-2 font-semibold text-white hover:bg-orange-600 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

