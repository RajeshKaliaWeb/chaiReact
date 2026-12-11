import { useState } from 'react'
import './App.css'
import Password from './components/Password'

function App() {
  return (
    <>
    <div className="flex w-full h-screen bg-gray-700 justify-center text-white items-start">      
      <Password/>
    </div>
    </>
  )
}

export default App
