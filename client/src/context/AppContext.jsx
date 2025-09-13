
import { useContext } from "react";
import { createContext } from "react";
import axios from 'axios'
import {toast} from 'react-hot-toast'
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

export const AppContext =createContext();
export const AppProvider =({ children })=>{

    const navigate = useNavigate()
    const [token, setToken] = useState(null)
    const [user, setUser] = useState(null)
    const [isOwner, setIsOwner] = useState(false)
    const [showLogin, setShowLogin] = useState(false)
    const [pickupDate, setpickupDate] = useState('')
    const [returnDate, setreturnDate] = useState('')

    const [cycles, setCycles] = useState([])


    //func to check if the user is logged in 
    const fetchUser = async ()=>{
        try {
            const {data} = await axios.get('/api/user/data')
            if (data.succss) {
                setUser(data.user)
                setIsOwner(data.user.role === 'owner')
            }else{
                navigate('/')
            }
            
        } catch (error) {
            toast.error(error.message)
            
        }
    }

    //func to fetch all cyles from server

    const fetchCycles = async ()=>{
        try {
            const {data}  = await axios.get('/api/user/cycles')
            data.success ?  setCycles(data.cycles) : toast.error(data.message)

        } catch (error) {
            toast.error(error.message)
            
        }
    }

    //func to logout the user
    const logout =()=>{
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
        setIsOwner(false)
        axios.defaults.headers.common['Authorization'] =''
        toast.success('You have been logged out Buddy')
    }
    //Use effect to retrieve localstorage

    useEffect(()=>{
        const token = localStorage.getItem('token')
        setToken(token)
        fetchCycles()
    },[])

    //useEffect to fetch user data when token is available
    useEffect(()=>{
        if(token){
            axios.defaults.headers.common['Authorization'] = `${token}`
            fetchUser()
        }
    },[token])
    const value ={
        navigate, axios, user, setUser, token , setToken, isOwner, setIsOwner,
        fetchUser, showLogin, setShowLogin, logout, fetchCycles, cycles, setCycles,
        pickupDate, setpickupDate, returnDate, setreturnDate

    }

    return <AppContext.Provider value={value}>
        { children }
    

    </AppContext.Provider>

}

export const useAppContext= ()=> {
    return useContext(AppContext)
}