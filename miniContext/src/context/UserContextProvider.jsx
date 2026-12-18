import React, { useState } from "react";
import userContext from "./UserContext";

const ContextProvider = ({children})=>{
    const [user, setUser] = useState(null);
    const [pass, setPass] = useState(null);
    return(
        <userContext.Provider value={{user, setUser, pass, setPass}}>
            {children}
        </userContext.Provider>
    )
}


export default ContextProvider;
