import React from "react";
import PageNav from "../components/PageNav";

function Login() {
  return (
    <main className="bg-gradient-to-br from-black via-gray-800 to-green-900 min-h-screen">
      <PageNav />

      {/* Centered Login Form */}
      <div className="flex justify-center items-center min-h-[calc(100vh-5rem)] px-4 pt-25">
        <form className="bg-gray-800 w-[calc(100vw-5rem)] max-w-md rounded-lg shadow-xl p-8 space-y-6 animate-fadeIn">
          <h2 className=" md:text-2xl font-bold text-center text-white">
            Welcome Back 👋
          </h2>

          {/* Email */}
          <div>
            <label className="text-sm md:text-lg block mb-2 font-semibold text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              className="text-sm md:text-lg w-full px-3 py-2 rounded-md bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm md:text-lg block mb-2 font-semibold text-gray-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="text-sm md:text-lg w-full px-3 py-2 rounded-md bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="Enter your password"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className=" text-sm md:text-lg w-full py-2 rounded-md font-bold bg-green-500 text-black hover:bg-transparent hover:text-green-400 hover:border hover:border-green-500 transition-all duration-300"
          >
            Login
          </button>

          {/* Extra Links */}
          <div className="text-xs md:text-sm flex justify-between  text-gray-400">
            <a href="#" className="hover:text-green-400">
              Forgot password?
            </a>
            <a href="#" className="hover:text-green-400">
              Create account
            </a>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Login;
