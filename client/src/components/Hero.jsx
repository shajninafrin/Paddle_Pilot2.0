import React from 'react'
import {useState}from "react"
import cycle2 from "../assets/cycle2.jpg"
import { useAppContext } from '../context/AppContext'
const Hero = () => {

    const[pickupLocation, setpickupLocation]= useState('');

    const{pickupDate, setpickupDate, returnDate, setreturnDate, navigate} = useAppContext()


    const handleSearch =(e)=> {
      e.preventDefault()
      navigate('/cycles?pickupLocation=' + pickupLocation + '&pickupDate=' 
      + pickupDate + '&returnDate=' + returnDate )
    }



  return (
    <div className= 'h-screen flex flex-col items-center gap-14 bg-light text-center'>
      <h1 className='text-4xl md:text-5xl font-semibold'> Cycles on Rent</h1>
      <form onSubmit={handleSearch} className='flex flex-col md:flex-row items-start md:items-center
      justify-between p-6 rounded-lg md-rounded-full w-full max-w-80 md:max-w-200 bg-blue-300 shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

        <div className= 'flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8 overflow-hidden'>
            
            <div className="flex felx-col ietms-start gap-2">
                <select required 
                value={pickupLocation} 
                onChange={(e)=>setpickupLocation(e.target.value)}>
                    <option value=""> Pickup Location</option>
                    <option value="Dhaka">Dhaka</option>
                    <option value="Coxs Bazar">Chittagong</option>
                    <option value="Bogura">Khulna</option>
                    <option value="Sylhet">Sylhet</option>

                </select>
                <p className='px-1 text-sm text-gray-500'>{pickupLocation ? pickupLocation: 'Please selct the location'}</p>
            </div>
            <div className="flex felx-col ietms-start gap-2">
                <label htmlFor='pickup-date'>Pick-up-Date</label>
                <input value={pickupDate || ""} onChange={e=> setpickupDate(e.target.value)} type='date' id="pickup-date" min={pickupDate || new Date().toISOString().split("T")[0]} className='text-sm text-gray-500' required/>
            </div>
            <div className="flex felx-col ietms-start gap-2">
                <label htmlFor='return-date'>Return-Date</label>
                <input value={returnDate || ""} onChange={e=> setreturnDate(e.target.value)} type='date' id="return-date" className='text-sm
                text-gray-500' required/>
            </div>

        </div>
            <button className='flex items-center justufy-center gap-1 px-9 py-3
            max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full
            cursor-pointer' >Search</button>
        

      </form>

      <img src={cycle2} alt="cycle" className='max-h-74' />
    </div>
  )
}

export default Hero
