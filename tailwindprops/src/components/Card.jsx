import React from 'react'
import images from '../assets/Real-WorldAI2.jpg'
function Card({username, bio="hii...", title="Hey Button"}) {
    
  return (
    <>
        <div className="flex justify-center items-center my-3">
            <div className="flex max-w-[350px] flex-col bg-gray-600 p-3 gap-3 text-white">
                <figure>
                  <img src={images} alt="" />
                </figure>
                <h3>Where can {username} I get some? {bio?.age}</h3>
                <p>The standard chunk of Lorem Ipsum used since 1966 is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.</p>
                <button className='bg-black'>Click {title} me..</button>
            </div>
        </div>
    </>
  )
}

export default Card