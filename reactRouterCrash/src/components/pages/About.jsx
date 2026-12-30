import React from 'react'
import siam from '../../assets/images/profile.webp'

function About() {
  return (
    <>
    <section className="w-[95%] md:w-[90%] lg:w-4/5 mx-auto mt-8">
        <div className="bg-[#e4e5e6] p-4 flex flex-col md:flex-row md:items-start gap-4">
            <figure className="group relative overflow-hidden bg-black text-white w-4/5 md:w-1/3 max-w-[310px] mx-auto md:mx-0 md:mt-10">
                <img src={siam} alt="Al Siam" className="w-full transition duration-300" />
                <div className="absolute inset-0 flex items-start justify-end p-6 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-black via-black/20 to-black/80 transition duration-500">
                    <h2 className="text-right uppercase font-normal">Welcome to <span className="font-extrabold">Al Siam World</span></h2>
                </div>
                <a href="#" className="absolute inset-0" aria-label="Welcome to Al Siam World"></a>
            </figure>
            <div className="md:w-[60%] md:ml-auto px-5 py-2.5 font-arial">
                <h2 className="w-2/5 min-w-fit text-2xl font-bold text-[#0155a3] border-b-[3px] border-white mb-2.5">About Me</h2>
                <p className="text-justify mb-8 leading-[25px] text-[#444]">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus nam debitis praesentium eligendi, laboriosam sint. Minus ad eaque iure magni, saepe expedita non eius voluptate nesciunt repellat tempora quod cupiditate nulla similique aspernatur qui, quae distinctio? Esse sed placeat eaque distinctio reprehenderit adipisci, sit minima? Commodi, veniam fugit. Officiis quasi quas quaerat aspernatur. Voluptatem alias doloremque omnis commodi temporibus, explicabo dolorum accusantium harum est iure, suscipit cupiditate aliquam, quas similique architecto enim neque fugiat saepe dolor corporis illo? Tenetur eveniet, adipisci tempora voluptatum eligendi ad est vel voluptates quibusdam sunt. Illum voluptatibus non saepe dolorum ab perspiciatis doloribus vero deserunt. Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus doloremque architecto ad voluptate, veniam quos delectus voluptatum temporibus neque excepturi rerum dolores, soluta ducimus quis voluptatibus, sequi debitis deleniti nihil molestiae ratione dignissimos perspiciatis assumenda? Perferendis adipisci voluptates nulla consectetur architecto accusantium tempora, sunt fugiat illo ab incidunt, consequuntur pariatur.</p>
                <button className="rounded-full px-8 py-2.5 text-white bg-[#0155a3] font-bold uppercase hover:bg-white hover:text-black transition duration-500">Hire Me</button>
            </div>
        </div>
    </section>
    </>
  )
}

export default About