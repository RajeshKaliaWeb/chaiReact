import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('gray')
  return (
    <>
    <div className="w-full h-screen transition-all duration-300 ease-in-out" style={{background: color}}>
      <div className="flex justify-center gap-2.5 fixed top-5 bg-amber-100 p-3 rounded-lg left-20 right-20">
        <button className='p-2 py-1 rounded-md text-white' style={{background: 'Black'}} onClick={()=>setColor('Black')}>Black</button>
        <button className='p-2 py-1 rounded-md text-white' style={{background: 'Orange'}} onClick={()=>setColor('Orange')}>Orange</button>
        <button className='p-2 py-1 rounded-md text-white' style={{background: 'Green'}} onClick={()=>setColor('Green')}>Green</button>
        <button className='p-2 py-1 rounded-md text-white' style={{background: 'Blue'}} onClick={()=>setColor('Blue')}>Blue</button>
        <button className='p-2 py-1 rounded-md text-black' style={{background: 'White'}} onClick={()=>setColor('White')}>White</button>
      </div>
    </div>
    </>
  )
}

export default App
