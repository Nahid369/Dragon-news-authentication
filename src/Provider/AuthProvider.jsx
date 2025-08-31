import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from '../firebase/firebase.config';

export const AuthContext = createContext()


const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    console.log(user)

    const personalInfo ={
        name:'Nahid',
        designation:'Mern stack web developer'
    }
    const signInNewUser = (email,password) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }
 
    const valueAssigned ={
        personalInfo,
        user,
        setUser,
        signInNewUser
    }
    useEffect(() =>{
        const unSubscribe= onAuthStateChanged(auth, (currentUser) =>{
            setUser(currentUser)
        })
        return () =>{
           unSubscribe()
        }
    },[])
    return (
       <AuthContext.Provider value={valueAssigned}>
          {children}
       </AuthContext.Provider>
    );
};

export default AuthProvider;