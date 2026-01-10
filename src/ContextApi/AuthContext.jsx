import { createContext, useContext, useState } from "react";

const AuthContext=createContext();

export default function AuthProvider({children}){
    const [user,setuser]=useState(null);

    const login=(username)=>{
       setuser({name:username}) 
    }
    const logout=()=>{
        setuser(null)
    }

    return(
    <AuthContext.Provider value={{login,logout,user}}>
        {children}
    </AuthContext.Provider>
    )
    
}

export const useAuth=()=>useContext(AuthContext)