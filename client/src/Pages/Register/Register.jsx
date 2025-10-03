import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch  } from "react-redux";
import { setCredentials } from "../../app/AuthSlice/AuthSlice";


export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()


    const [user , setUser] = useState({
        username:null,
        email:null,
        password:null
    })

    const handleinput=(e)=>{
     let name = e.target.name
     let value = e.target.value

     setUser({
        ...user,[name]:value,
     })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(user)
        try {
           const response = await fetch(`http://localhost:5001/register`,{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(user)
      });

      const data = await response.json();
      console.log(data);

       if (!response.ok) {
      // If backend returns multiple errors (Zod), join them
      const errorMsg = Array.isArray(data.msg) ? data.msg.join("\n") : data.msg;
      alert(errorMsg); 
    } else {
      dispatch(setCredentials({ token: data.token}))
      alert("Registration successful!");
      navigate("/login"); 
    }

      console.log(response);
        } 
        catch (error) {
          console.log(error);
          alert("something went wrong")
        }
     
    }

      return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex w-full max-w-5xl rounded-2xl shadow-lg overflow-hidden">
        
        {/* Left: Anime Image */}
        <div className="w-1/2 hidden md:block">
          <img
            src="https://a.storyblok.com/f/178900/920x518/dc2c481b7c/please-put-them-on-takamine-san.jpg/m/filters:quality(95)format(webp)" 
            alt="Anime background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Register Form */}
        <div className="w-full md:w-1/2 bg-white p-10">
          <h2 className="text-3xl font-bold text-orange-500 mb-6">
            Create an Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
               required
               value={user.username}
               onChange={handleinput}
              />
            </div>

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
              onChange={handleinput}
              />
            </div>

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
              onChange={handleinput}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-orange-500 py-2 font-semibold text-white hover:bg-orange-600 transition"
            >
              Register
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
