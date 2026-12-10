import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function MyApp(){
  return(
    <>
      <div className="myname">
        <h2>Hello World !</h2>
        <p>hii i am rajesh..</p>
      </div>
    </>
  )
}

const customElment = {
    type: 'a',
    props: {
        href: "https://www.google.com/",
        target: "_blank"
    },
    children: 'Click Visit Google'
}

const anotherElement = (
  <>
  <h1>Chai Aur Code !</h1>
  <a href="#url">anather links</a>
  </>
)

const antherUser = 'Chai Aur React || '

const cretElmnt = React.createElement(
  'a',
  {href: "google.com", target: "_blacnk"},
  'hii iam raj',
  antherUser
)

createRoot(document.getElementById('root')).render(
  
    // <MyApp /> || MyApp()
    cretElmnt
  
)
