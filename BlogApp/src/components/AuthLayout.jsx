import React from 'react'
import {useState , useEffect } from 'react'
import { useSelector } from 'react-redux';


import { useNavigate } from 'react-router-dom'

//authStatus logged in = true logged out = false 
// authentication true = no need to logged in 

export default function Protected({children, authentication = true}) {

    const navigate = useNavigate();
    const [loading , setLoading] = useState(true);
    const authStatus = useSelector(state => state.auth.status) // Redux se auth Status read kiya hain

    useEffect( ()=> {
        ;
            if( authentication && authStatus !== authentication){
                navigate("/login");
            } else if(!authentication && authStatus !== authentication){
            navigate("/")
        }
        setLoader(false)
    } , [authStatus , authentication , navigate])
    
         return loader ? <h1>Loading...</h1> : <>{children}</>
}
