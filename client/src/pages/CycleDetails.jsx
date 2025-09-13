import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyCycleData } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
//import { assets } from '../assets/assets'
import toast from 'react-hot-toast'


function CycleDetails() {

  const {id} = useParams()
  const {cycles, axios, pickupDate, setpickupDate, returnDate, setreturnDate}
  = useAppContext()

  const navigate =useNavigate()
  const [cycle, setCycle] = useState(null)
  const currency = import.meta.env.VITE_CURRENCY

  const handleSubmit = async (e)=>{
    e.preventDefault();
    try {
      await axios.post('/api/bookings/create',{
        cycle: id,
        pickupDate,
        returnDate
      })

      if (data.success) {
        toast.success(data.message)
        navigate('/my-bookings')
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      
    }
  }

  useEffect(()=>{
    setCycle(dummyCycleData.find(cycle => cycle._id === id ))
  }, [cycles, id])
  return cycle ? ( 
    <div className= 'px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
      <button onDoubleClick={()=> navigate(-1)} className = 'flex items-center gap-2 text-grey-500 cursor-pointer mb-6'>
      Back
      </button> 
      

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>

        {/*at left cycle img and details bro*/}

        <div className='lg:col-span-2'>
          <img src={cycle.image} alt='' className="w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md" />
          <div className= 'span-y-6'>
            <div>
              <h1 className = 'text-3xl font-bold'> {cycle.model}</h1>
              <p className= 'text-grey-500 text-lg'>{cycle.category}</p>

            </div>

            <hr className='border-borderColor my-6'/>
          {/*description*/}
            
            <div>
              <h1 className='text-xl font-medium mb-3'>Description</h1>
              <p className='text-grey-500'>{cycle.description}</p>
            </div>

          </div>
  
        </div>

      {/* rigt Booking form*/}
        <form onSubmit={handleSubmit} className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-grey-500 '>
          <p>{currency} {cycle.pricePerDay} <span className ='text-base 
          text-grey-400 font-normal'>per day</span></p>

          <hr className= 'border-borderColor my-6' />
          <div flex flex-col gap-2>
            <label htmlFor= 'pickup-date'> Pickup Date</label>
            <input value={pickupDate} onChange={(e)=>setpickupDate(e.target.value)}
            type="date" className='border borderColor px-3 py-2 rounded-lg' 
            required id='pickup-date' min={new Date().toISOString().split('T')[0]}/>

          </div>
          <div flex flex-col gap-2>
            <label htmlFor= 'return-date'> Return Date</label>
            <input value={returnDate} onChange={(e)=>setreturnDate(e.target.value)}
            type="date" className='border borderColor px-3 py-2 rounded-lg' 
            required id='Return-date' min={new Date().toISOString().split('T')[0]}/>

          </div>

          <button className='w-full bg-primary hover:bg-primary-dull
          transition-all py-3 font-medium tex-white rounded-xl cursor-ointer'>
          Book Now </button>
        </form>

      </div>
    </div>
  ) : <loader/>
}

export default CycleDetails
