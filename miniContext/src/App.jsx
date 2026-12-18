import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import ContextProvider from './context/UserContextProvider'

function App() {
  return (
    <ContextProvider>
      <h1>Chai Aur Code Context API</h1>
      <Profile />
      <Login />
    </ContextProvider>
  )
}

export default App
