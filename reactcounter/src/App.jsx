import { useState } from 'react'
import './App.css'

function App() {
  const [value, setValue] = useState(5);

  const addValue = () =>{
    console.log('Add Value +', Math.random())
    if(value >= 10){
      setValue(value)
    } else{
      setValue(prev => prev + 1)
    }
  }
  const removeValue = ()=>{
    console.log('Remove Value -', Math.random())
    if(value <= 0){
      setValue(value)
    } else{
      setValue(prev => prev - 1)
    }
  }

  return (
    <>
    <h1>Chau Aur Code..</h1>
    <h3>Counter Value: {value}</h3>
    <button onClick={addValue}>Add Value +</button>
    <button onClick={removeValue}>Remove Value -</button>
    </>
  )
}

export default App
