import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'

function Github() {

const data = useLoaderData();

// const [data, setData] = useState([])

// useEffect(()=>{
//     fetch("https://api.github.com/users/RajeshKaliaWeb")
//     .then(res => res.json())
//     .then(data =>{
//         console.log();
//         setData(data)
//     })
// }, [])

  return (
    <>
    <div className="p-8">
        <h1 className='text-center mb-4'>Github: {data.followers}</h1>
        <div className="flex items-center gap-3.5 bg-gray-600 p-3 text-white">
            <img src={data.avatar_url} className='object-cover' style={{width: '300px', height: '300px'}} alt="" />
            <div className="flex flex-col">
                <h2><strong>Name: {data.name}</strong></h2>
                <h3>ID: {data.id}</h3>
            </div>
        </div>
    </div>
    </>
  )
}

export default Github

export const gitLoader = async ()=>{
    const respon = await fetch('https://api.github.com/users/RajeshKaliaWeb')
    return respon.json()
}