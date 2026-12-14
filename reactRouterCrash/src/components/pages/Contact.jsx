import React from 'react'

function Contact() {
  return (
    <>
    <section className="w-[95%] md:w-[90%] lg:w-4/5 mx-auto mt-8 bg-cover bg-no-repeat font-arial" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('/images/contact.jpg')"
    }}>
        <h2 className="w-[200px] mx-auto py-2.5 text-white text-center text-2xl font-bold border-b-[3px] border-white">
                    Contact Me
                </h2>

                <form action="" className="p-5 mt-5 text-center">

                    <input
                        type="text"
                        placeholder="First Name"
                        required
                        className="w-[90%] md:w-[70%] p-2.5 mb-2.5 text-base text-[#333] rounded-[5px] outline-none bg-white"
                    />

                    <input
                        type="text"
                        placeholder="Last Name"
                        required
                        className="w-[90%] md:w-[70%] p-2.5 mb-2.5 text-base text-[#333] rounded-[5px] outline-none bg-white"
                    />

                    <input
                        type="text"
                        placeholder="Email or Phone Number"
                        className="w-[90%] md:w-[70%] p-2.5 mb-2.5 text-base text-[#333] rounded-[5px] outline-none bg-white"
                    />

                    <input
                        type="text"
                        placeholder="Message subject"
                        className="w-[90%] md:w-[70%] p-2.5 mb-2.5 text-base text-[#333] rounded-[5px] outline-none bg-white"
                    />

                    <textarea
                        cols={30}
                        rows={5}
                        placeholder="Write Your Message Here"
                        required
                        className="w-[90%] md:w-[70%] p-2.5 mb-12 text-[17px] text-[#333] rounded-[5px] outline-none bg-white"
                    ></textarea>

                    <input
                        type="submit"
                        value="Submit Form"
                        className="w-[90%] md:w-[70%] p-2.5 mb-2.5 text-base text-[#333] rounded-[5px] outline-none cursor-pointer bg-white hover:bg-[#006eff] hover:text-white transition duration-500"
                    />

                </form>
    </section>
    </>
  )
}

export default Contact