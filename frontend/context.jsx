import React, { useEffect, useState, createContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export const UserContext = createContext();

export const UserContextProvider = (props) => {
   axios.defaults.withCredentials = true;
   const [role,setRole] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoggedin,setIsLoggedin] = useState(false);

  const getAuthState = async()=>{
        try{
            const {data} = await axios.get('http://localhost:3000/api/user/is-auth')
            if(data.success){
                setIsLoggedin(true);
                getUserData();
            }
        }catch(error){
            toast.error(error.message);
        }
    }
    const getUserData = async()=>{
        try{
            const {data} = await axios.get('http://localhost:3000/api/user/getUser')
            if(data.success){
                setUser(data.userData);
            }else{
                toast(data.message);
            }
        }catch(error){
            toast.error(error.message)
        }
    }
    useEffect(()=>{
     getAuthState();
    //  getUserData();
    },[]);

  return (
    <UserContext.Provider value={{ user, setUser,isLoggedin,setIsLoggedin,getAuthState,role,setRole}}>
      {props.children}
    </UserContext.Provider>
  );
};
