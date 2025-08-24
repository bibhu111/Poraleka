import React from 'react'
import { assets, roomsDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
// import StarRating from '../components/StarRating'


const AllRooms = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32'>
      <div className='w-full max-w-5xl'>
        <div className='flex flex-col items-center text-center mb-10'>
          <h1 className='font-playfair text-4xl md:text-[40px]'>Available Courses</h1>
          <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-2xl'>Learn. Grow. Succeed. Explore our courses and start your journey today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {roomsDummyData.map((room) => (
            <div
              key={room._id}
              className="relative rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => { navigate(`/room/${room._id}`); scrollTo(0, 0); }}
            >
              <img
                src={room.images[0]}
                alt="hotel-img"
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-2xl md:text-3xl font-playfair font-bold text-center px-4">
                  {room.hotel.name}
                </p>
              </div>
              {/* Always show the title at center, not just on hover: */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p className="text-white text-2xl md:text-3xl font-playfair font-bold text-center px-4 drop-shadow-lg">
                  {room.hotel.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllRooms