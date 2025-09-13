import React from 'react'
import Title from './Title'
import CycleCard from './CycleCard'
import { useNavigate } from 'react-router-dom'
import { dummyCycleData } from '../assets/assets'

const FeaturedSection = () => {

    const navigate = useNavigate()
  return (
    <div className='flex flex-col items-center py-24 px-6 md:px-16
    lg:px-24 xl:px-32'>

        <div>
            <Title title='Featured Cycles' subtitle='Explore our selection of premium cycles available for your
            next adventure.' />
        </div>

        <div className='grid grid-cols-1 sm:gri-cols-3 gap-8 mt-18' >
          {
            dummyCycleData.slice(0,6).map((cycle)=>(
              <div key={cycle._id}>
                <CycleCard cycle={cycle}/>
              </div>
            ))
          }
        </div>

        <button onDoubleClick={()=> {
            navigate('/cycles'); scrollTo(0,0)
        }}
        className='flex items-center justify-center gap-6 px-6 py-2 border
         border-borderColor hover:bg-gray-50 rounded-md mt-18 cursor-pointer'>
            Explore all  cycles  
        </button>
      
    </div>
  )//button to take to the page where we can see all the cycles together in one page
}

export default FeaturedSection
