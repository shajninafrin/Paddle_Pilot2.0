import React, { useState } from 'react'
import Title from '../components/Title'
import { dummyCycleData } from '../assets/assets'
import CycleCard from '../components/CycleCard'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { useEffect } from 'react'

const Cycles = () => {
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const returnDate = searchParams.get('returnDate')

  const { cycles, axios } = useAppContext()
  const [input, setInput] = useState('')
  const [filteredCycles, setFilteredCycles] = useState([])

  const isSearchData = pickupLocation && pickupDate && returnDate

  const applyFilter = () => {
    const baseCycles = cycles.length > 0 ? cycles : dummyCycleData
    if (input === '') {
      setFilteredCycles(baseCycles)
      return
    }
    const filtered = baseCycles.filter((cycle) =>
      cycle.category.toLowerCase().includes(input.toLowerCase()) ||
      cycle.transmission.toLowerCase().includes(input.toLowerCase())
    )
    setFilteredCycles(filtered)
  }

  const searchCycleAvailability = async () => {
    try {
      const { data } = await axios.post('/api/bookings/check-availability', {
        location: pickupLocation,
        pickupDate,
        returnDate
      })
      if (data.success) {
        setFilteredCycles(data.availableCycles)
        if (data.availableCycles.length === 0) {
          alert('No Cycle Available now!')
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    if (isSearchData) {
      searchCycleAvailability()
    } else {
      // Show all cycles by default
      setFilteredCycles(cycles.length > 0 ? cycles : dummyCycleData)
    }
  }, [cycles])

  useEffect(() => {
    if (!isSearchData) {
      applyFilter()
    }
  }, [input])

  return (
    <div>
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Title title='Available Cycles' />
        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type='text'
            placeholder='search by make, model, or features'
            className='w-full h-full outline-none text-grey-500'
          />
        </div>
      </div>

      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p>Showing {filteredCycles.length} Cycles</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 
        xl:px-20 max-w-7xl mx-auto'>
          {filteredCycles.map((cycle, index) => (
            <div key={index}>
              <CycleCard cycle={cycle} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cycles