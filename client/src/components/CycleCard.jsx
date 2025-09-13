import React from 'react'
import { useNavigate } from 'react-router-dom'

const CycleCard = ({cycle}) => {
    const currency = import.meta.env.VITE_CURRENCY
    const navigate = useNavigate()
  return (
    //on picture Available text and price 
    <div onClick={()=> {navigate(`/cycle-details/${cycle._id}`); scrollTo(0,0)}} 
    className='group rounded-xl overflow-hidden shadow-lg
    hover:-translate-y-1 transition-all duration-500 cursor-pointer'>
        <div className='relative h-48 overflow-hidden'>
            <img src={cycle.image} alt="Cycle Image" className=" w-full h-full object-cover
            transition-transform duration-500 group-hover:scale-105" />

            {cycle.isAvailable && <p className= 'absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full'>Available Now </p>}
            <div className='absolute bottom-4 right04 bg-blacl/80 backdrop-blur-sm
            text-white px-3 py-2 roundded-lg'>
                <span className='font-semibold'>{currency}{cycle.pricePerDay}</span>
                <span className='text-sem text-white/80'> /day</span>
            </div>

        </div>

        <div className='p=4 sm:p=5'>
            <div className='flex justify-between items-start mb-2'>
                <div>
                    <h3 className='text-lg front-medium'>{cycle.brand} {cycle.model}</h3>
                    <p className='text-muuted-foreground text-sm'>{cycle.category}</p>
                </div>

            </div>
        </div>
    </div>
  )
}

export default CycleCard;
