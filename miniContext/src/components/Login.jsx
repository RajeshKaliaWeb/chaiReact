import React, { useState, useContext } from 'react'
import userContext from '../context/UserContext';


function Login() {

    const {setUser} = useContext(userContext);
    const {setPass} = useContext(userContext);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handelSubmit = ()=>{
        setUser({username});
        setPass({password});
    }

  return (
    <>
        <div className="flex">
            <h2>Username:</h2>
            <input type="text" name="" value={username} onChange={(ev)=> setUsername(ev.target.value)} id="" />
            <h2>Password:</h2>
            <input type="text" name="" value={password} onChange={(ev)=> setPassword(ev.target.value)} id="" />
            <button onClick={handelSubmit}>Submit</button>
        </div>
    </>
  )
}

export default Login