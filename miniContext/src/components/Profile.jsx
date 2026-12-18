import React, { useContext } from 'react'
import userContext from '../context/UserContext';


function Profile() {
    const {user} = useContext(userContext);
    const {pass} = useContext(userContext);
    if (!user) return <div>Please login</div>;
  return (
    <div>
        <h1>Profile Name: {user.username}</h1>
        <h2>Password: {"•".repeat(pass.password.length)}</h2>
    </div>
  )
}

export default Profile