import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeaturedDestination = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
      <Title title='Featured Learning Destinations' subtitle={"Discover top-rated courses and learning experiences designed to help you grow your skills and advance your career. From beginner-friendly programs to expert-level masterclasses, find the perfect destination for your educational journey — all in one place."
      }/>
      <div className='flex flex-wrap justify-center items-center gap-6 mt-20'>
        {roomsDummyData.slice(0,4).map((room,index)=>(
          <HotelCard key={room._id} room={room} index={index}/>
        ))}
      </div>

      <button onClick={()=>{navigate('/courses'); scrollTo(0,0)}}
       className='mt-10 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-semibold shadow transition duration-200'>
        View All Courses
      </button>
    </div>
  )
}

export default FeaturedDestination