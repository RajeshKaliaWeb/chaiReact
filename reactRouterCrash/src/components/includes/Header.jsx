import React from 'react'
import ad22 from '../../assets/images/ad22.webp'
import { NavLink } from 'react-router'

function Header() {
  return (
    <>
    <header className="w-[95%] md:w-[90%] lg:w-4/5 mx-auto">
        <div className="my-4 flex flex-col md:flex-row md:items-center gap-4">
            <div className="group flex w-full md:w-2/5 text-[25px] md:text-3xl lg:text-[40px] font-bold uppercase">
                <span className="text-[#e62e00] group-hover:text-[#0059ff] transition-colors duration-500">R</span>
                <span className="text-[#e62e00] group-hover:text-[#15ff00] transition-colors duration-500">A</span>
                <span className="text-[#0059ff] group-hover:text-[#e62e00] transition-colors duration-500">J</span>
                <span className="text-[#0059ff] group-hover:text-[#ff00b3] transition-colors duration-500">E</span>
                <span className="text-[#0056f5] group-hover:text-[#ffd000] transition-colors duration-500">S</span>
                <span className="text-[#0059ff] group-hover:text-[#0059ff] transition-colors duration-500">H</span>
                <span className="text-[#ff00b3] group-hover:text-[#ff7300] transition-colors duration-500">w</span>
                <span className="text-[#ff00b3] group-hover:text-[#15ff00] transition-colors duration-500">o</span>
                <span className="text-[#ff00b3] group-hover:text-[#ff00b3] transition-colors duration-500">r</span>
                <span className="text-[#ff00b3] group-hover:text-[#ff0000] transition-colors duration-500">l</span>
                <span className="text-[#ff00b3] group-hover:text-[#ffd000] transition-colors duration-500">d</span>
                <span className="text-[#04a704] group-hover:text-[#0004ff] transition-colors duration-500">.</span>
            </div>
            <div className="hidden md:block md:w-[59.5%] overflow-hidden rounded">
                <img src={ad22} alt="" className="w-full rounded hover:opacity-90 md:hover:scale-100 lg:hover:scale-110 transition duration-1000" />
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
                    <NavLink to="about" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>About</NavLink>
                </li>
                <li>
                    <NavLink to="features" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Features</NavLink>
                </li>
                <li>
                    <NavLink to="contact" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Contact</NavLink>
                </li>
                <li>
                    <NavLink to="github" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Github</NavLink>
                </li>
                <li>
                    <NavLink to="blog" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Blog</NavLink>
                </li>
                <li>
                    <NavLink to="shop" 
                    className={({isActive})=>
                        `inline-block text-white text-xs sm:text-[15px] md:text-lg lg:text-xl mx-1.5 sm:mx-2.5 md:mx-4 lg:mx-5 py-1.5 ${isActive ? "border-white" : "border-transparent"} border-y-4 border-transparent hover:border-white transition`
                    }>Shop</NavLink>
                </li>
                <li><NavLink to="/cart" className="inline-block text-white px-3 py-2">Cart</NavLink></li>
                <li><NavLink to="/login" className="inline-block text-white px-3 py-2">My Account</NavLink></li>
            </ul>
        </nav>
    </header>
    </>
  )
}

export default Header