import './App.css'
import Card from './components/Card'

function App() {
  let myObj = {
    name: "suman kali",
    age: 28
  }
  return (
    <>
      <div className="flex justify-center mt-6">
        <h1>Chau Aur Code !</h1>
        <h2>Chau Aur Code ! JS Code</h2>
      </div>
      <Card username="Rajesh Kalia" bio={myObj} />
      <Card username="Kalia" />
    </>
  )
}

export default App
