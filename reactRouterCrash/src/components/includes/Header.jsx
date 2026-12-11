import React from 'react'
import ad22 from '../../assets/images/ad22.jpg'
import { NavLink } from 'react-router'

function Header() {
  return (
    <>
    <header class="w-[95%] md:w-[90%] lg:w-4/5 mx-auto">
        <div class="my-4 flex flex-col md:flex-row md:items-center gap-4">
            <div class="group flex w-full md:w-2/5 text-[25px] md:text-3xl lg:text-[40px] font-bold uppercase">
                <span class="text-[#e62e00] group-hover:text-[#0059ff] transition-colors duration-500">A</span>
                <span class="text-[#e62e00] group-hover:text-[#15ff00] transition-colors duration-500">l</span>
                <span class="text-[#0059ff] group-hover:text-[#e62e00] transition-colors duration-500">s</span>
                <span class="text-[#0059ff] group-hover:text-[#ff00b3] transition-colors duration-500">i</span>
                <span class="text-[#0056f5] group-hover:text-[#ffd000] transition-colors duration-500">a</span>
                <span class="text-[#0059ff] group-hover:text-[#0059ff] transition-colors duration-500">m</span>
                <span class="text-[#ff00b3] group-hover:text-[#ff7300] transition-colors duration-500">w</span>
                <span class="text-[#ff00b3] group-hover:text-[#15ff00] transition-colors duration-500">o</span>
                <span class="text-[#ff00b3] group-hover:text-[#ff00b3] transition-colors duration-500">r</span>
                <span class="text-[#ff00b3] group-hover:text-[#ff0000] transition-colors duration-500">l</span>
                <span class="text-[#ff00b3] group-hover:text-[#ffd000] transition-colors duration-500">d</span>
                <span class="text-[#04a704] group-hover:text-[#0004ff] transition-colors duration-500">.</span>
            </div>
            <div class="hidden md:block md:w-[59.5%] overflow-hidden rounded">
                <img src={ad22} alt="" class="w-full rounded hover:opacity-90 md:hover:scale-100 lg:hover:scale-110 transition duration-1000" />
            </div>
        </div>
        <nav className="mb-1.5">
            <ul className="flex flex-wrap items-center bg-[#0099ff] px-3 sm:px-5 py-3 sm:py-4">
                <li>
                    <NavLink to="/" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Home</NavLink>
                </li>
                <li>
                    <NavLink to="post" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Post</NavLink>
                </li>
                <li>
                    <NavLink to="features" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Features</NavLink>
                </li>
                <li>
                    <NavLink to="portfolio" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Portfolio</NavLink>
                </li>
                <li>
                    <NavLink to="about" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>About</NavLink>
                </li>
                <li>
                    <NavLink to="contact" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Contact</NavLink>
                </li>
            </ul>
        </nav>
    </header>
    </>
  )
}

export default Header