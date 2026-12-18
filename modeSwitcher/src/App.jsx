import { useState } from 'react'
import './App.css'

function App() {
  const [themeMode, setThemeMode] = useState('light');
  const lightMode = ()=>{}
  const darkMode = ()=>{}
  return (
    <ThemeProvider value={{themeMode, lightMode, darkMode}}>
    <div className="flex flex-col">
      <div>
      </div>
      <div>
      </div>
    </div>
    </ThemeProvider>
  )
}

export default App
