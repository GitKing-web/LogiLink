import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaGoogle, FaFacebook } from 'react-icons/fa'

const Register = () => {
  return (

    <section className="flex items-center justify-center min-h-screen bg-[#101820] text-white px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.7 }}
        className="bg-[#1B1F2B] p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Create an Account 
        </h1>

        <form className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Full Name</label>
            <input 
              type="text" 
              className="w-full mt-1 p-3 bg-[#101820] border border-gray-600 rounded-lg focus:outline-none focus:border-[#FFD600]"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input 
              type="email" 
              className="w-full mt-1 p-3 bg-[#101820] border border-gray-600 rounded-lg focus:outline-none focus:border-[#FFD600]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input 
              type="password" 
              className="w-full mt-1 p-3 bg-[#101820] border border-gray-600 rounded-lg focus:outline-none focus:border-[#FFD600]"
              placeholder="••••••••"
            />
          </div>
          <button className="w-full bg-[#FFD600] text-black py-3 rounded-lg font-semibold hover:scale-105 transition">
            Sign Up
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-600" />
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-600" />
        </div>

        <div className="flex flex-col gap-3">
          <button className="flex items-center justify-center gap-2 bg-[#FFFFFF] text-black py-2 rounded-lg font-medium hover:opacity-90 transition">
            <FaGoogle /> Continue with Google
          </button>
          <button className="flex items-center justify-center gap-2 bg-[#3B5998] text-white py-2 rounded-lg font-medium hover:opacity-90 transition">
            <FaFacebook /> Continue with Facebook
          </button>
        </div>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-[#FFD600] hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </section>
  )
}

export default Register