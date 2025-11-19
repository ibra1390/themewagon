import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    /* Logo */
    <header className="w-full flex justify-around items-center p-4 bg-white md:bg-white/80 ">
      <div className="flex items-center">
        <img className="w-24 mr-[15%]" src="navbar/logo.png" alt="logo" />
        {/* Navegador */}
        <nav className="hidden md:flex gap-8 text-gray-700 ">
          <Link to="/" className="flex items-center gap-1 hover:text-gray-900 transition cursor-pointer">
            <span>Home</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7"/>
            </svg>
          </Link>
          <Link to="/services" className="flex items-center gap-1 hover:text-gray-900 transition cursor-pointer">
            <span>Service</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7"/>
            </svg>
          </Link>
          <Link to="/projects" className="flex items-center gap-1 hover:text-gray-900 transition cursor-pointer">
            <span>Works</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7"/>
            </svg>
          </Link>
          <div className="flex items-center gap-1 hover:text-gray-900 transition  cursor-pointer">
            <span>News</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7"/>
            </svg>
          </div>
          <div className="flex items-center gap-1 hover:text-gray-900 transition cursor-pointer">
            <span>Contact</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7"/>
            </svg>
          </div>
        </nav>
      </div>

      {/* BOTONES DE LOGIN Y SIGNUP*/}
      <div className="hidden sm:flex gap-4 items-center">
        <div className="text-blue-500 font-semibold hover:underline">Log In</div>
        <div className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#a684e3] via-[#888bea] to-[#698ef2] px-3 rounded-lg shadow-sm shadow-violet-400 hover:scale-105 transition">
          Sign Up
        </div>
      </div>
    </header>
  );
}