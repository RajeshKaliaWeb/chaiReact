import React from 'react'
import design from '../../assets/images/design.webp'
import logo from '../../assets/images/logo.webp'
import coding from '../../assets/images/coding.webp'

function Home() {
  return (
    <>
    <div className="w-[95%] md:w-[90%] lg:w-4/5 mx-auto font-arial flex flex-col lg:flex-row lg:justify-between lg:items-start">
        <div className="lg:w-[63%] bg-[#e1e3e4]">
            <article className="p-4 border-b-[10px] border-white overflow-hidden">
                <h2 className="text-[#0077ff] text-2xl font-bold border-b-[3px] border-white mb-2.5">What is Web Design?</h2>
                <img src={design} decoding="async" fetchPriority="high" alt="" className="block mx-auto w-36 sm:w-[150px] md:float-right md:ml-4 md:w-[300px] p-1.5 border-[3px] border-white rounded-[10px]" />
                <p className="text-[#1b1b1b] text-justify py-2.5 pr-2.5 line-clamp-4 md:line-clamp-6">Web design refers to the design of websites that are displayed on the internet. It usually refers to the user experience aspects of website development rather than software development. Web design used to be focused on designing websites for desktop browsers; however, since the mid-2010s, design for mobile and tablet browsers has become ever-increasingly important.</p>
                <a href="#" className="block mx-auto md:mx-0 mt-4 w-[100px] text-center text-sm md:text-base text-black px-2.5 py-1.5 md:px-5 md:py-2 border-2 border-[#0051ff] rounded-full hover:bg-[#0051ff] hover:text-white transition duration-500">Learn More</a>
            </article>
            <article className="p-4 border-b-[10px] border-white overflow-hidden">
                <h2 className="text-[#0077ff] text-2xl font-bold border-b-[3px] border-white mb-2.5">Logo design: All you need to know</h2>
                <img src={logo} loading="lazy" decoding="async" alt="" className="block mx-auto w-36 sm:w-[150px] md:float-right md:ml-4 md:w-[300px] p-1.5 border-[3px] border-white rounded-[10px]" />
                <p className="text-[#1b1b1b] text-justify py-2.5 pr-2.5 line-clamp-4 md:line-clamp-6">Your logo is you or your business' first point of contact with the outside world. If people connect with your branding, the likelihood is they'll be more open to whatever it is offering them. Great logo design requires a complex mixture of design skills, creative theory and skilful application.</p>
                <a href="#" className="block mx-auto md:mx-0 mt-4 w-[100px] text-center text-sm md:text-base text-black px-2.5 py-1.5 md:px-5 md:py-2 border-2 border-[#0051ff] rounded-full hover:bg-[#0051ff] hover:text-white transition duration-500">Learn More</a>
            </article>
            <article className="p-4 border-b-[10px] border-white overflow-hidden">
                <h2 className="text-[#0077ff] text-2xl font-bold border-b-[3px] border-white mb-2.5">What is programming?</h2>
                <img src={coding} loading="lazy" decoding="async" alt="" className="block mx-auto w-36 sm:w-[150px] md:float-right md:ml-4 md:w-[300px] p-1.5 border-[3px] border-white rounded-[10px]" />
                <p className="text-[#1b1b1b] text-justify py-2.5 pr-2.5 line-clamp-4 md:line-clamp-6">Computer programs (or software) are what make computers work. Without software, modern computers are just complicated machines for turning electricity into heat. It’s software on your computer that runs your operating system, browser, email, games, movie player – just about everything.</p>
                <a href="#" className="block mx-auto md:mx-0 mt-4 w-[100px] text-center text-sm md:text-base text-black px-2.5 py-1.5 md:px-5 md:py-2 border-2 border-[#0051ff] rounded-full hover:bg-[#0051ff] hover:text-white transition duration-500">Learn More</a>
            </article>
        </div>

        <aside className="lg:w-[35%] bg-[#e2e2e2]">
            <div>
                <h2 className="text-white text-2xl font-bold bg-[#0077ff] px-2.5 py-1">Latest Post</h2>
                <ul className="p-4 lg:h-[50vh] overflow-auto list-disc">
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">Logo design: All you need to know</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">What is programming?</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">Ethical Hacking Course Syllabus</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">10 Rules on How to Become a Professional Programmer</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">What is Web Design?</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">How To Become A Programmer: Basic Tips</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">Freelancing guide for beginners</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">What roles can you do as a freelancer?</a></li>
                </ul>
            </div>
            <div>
                <h2 className="text-white text-2xl font-bold bg-[#0077ff] px-2.5 py-1">Recent Post</h2>
                <ul className="p-4 lg:h-[55vh] overflow-auto list-disc">
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">What is Web Design?</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">How To Become A Programmer: Basic Tips</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">Freelancing guide for beginners</a></li>
                    <li className="p-2.5 ml-6 text-[#383838] text-[15px]"><a href="#" className="hover:underline">What roles can you do as a freelancer?</a></li>
                </ul>
            </div>
        </aside>
    </div>
    </>
  )
}

export default Home