import React, { useCallback, useEffect, useRef, useState } from 'react'

function Password() {
const [length, setLength] = useState(7);
const [number, setNumber] = useState(false);
const [charecter, setCharecter] = useState(false);
const [password, setPassword] = useState();

const useRefc = useRef()

const passwordGeneretor = useCallback(()=>{

  let pass = ''
  let strin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

  if(number) strin += '1234567890'
  if(charecter) strin += '!@#$%^&*()-_+=[]{}|\:;<>,.?/~'

  for (let index = 0; index <= length; index++) {
    const randm = Math.floor(Math.random() * strin.length + 1);
    pass += strin.charAt(randm)
    
  }
  setPassword(pass)

},[length, number, charecter])

const copyText = useCallback(()=>{
  useRefc.current?.select();
  window.navigator.clipboard.writeText(password);
}, [password])

useEffect(()=>{

  passwordGeneretor()

}, [length, number, charecter])


  return (
    <>
      <div className="flex bg-gray-900 rounded-2xl mt-4 px-4 py-5 max-w-[550px] w-full flex-col justify-center text-center gap-2.5">
        <h1>Password Generetor</h1>
        <div className="flex">
          <input className='bg-white px-2.5 text-black w-full' type='text' value={password} placeholder='Password' ref={useRefc} />
          <button className='bg-blue-600 cursor-pointer px-3' onClick={copyText}>Copy</button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
          <input type="range" value={length} min={7} max={80}
          onChange={(ev)=> setLength(ev.target.value)} />
          <label>Length = {length}</label>
        </div>
        <div className="flex items-center gap-1">
          <input type="checkbox" onChange={()=>setNumber((prev) => !prev)} value={number} name="" id="" />
          <label>Number</label>
        </div>
        <div className="flex items-center gap-1">
          <input type="checkbox" value={charecter} onChange={()=>setCharecter((prev) => !prev)} name="" id="" />
          <label>Character</label>
        </div>
        </div>
      </div>
    </>
  )
}

export default Password