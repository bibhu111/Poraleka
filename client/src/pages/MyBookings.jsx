import React, { useState } from 'react'
import Title from '../components/Title'
import { userBookingsDummyData } from '../assets/assets'

const MyBookings = () => {
  const [bookings] = useState(userBookingsDummyData)
  return (
    <div className='py-28 md:pb-35 px-4 md:px-16 lg:px-24 xl:px-32'>
      <Title title='My Bookings' subtitle="Secure Your Spot Today – Learn, Grow, and Succeed!" align='left' />

      <div className='max-w-3xl mt-8 w-full text-gray-800'>

        {/* Header */}
        <div className='hidden md:grid md:grid-cols-2 w-full border-b border-gray-200 font-medium text-base py-2 items-center'>
          <div className="pl-2">Course</div>
          <div className="text-center">Payment Status</div>
        </div>

        {/* Bookings */}
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className='grid grid-cols-1 md:grid-cols-2 w-full border-b border-gray-100 py-6 items-center'
          >
            {/* Course Details */}
            <div className='flex items-center gap-4'>
              <img src={booking.room.images[0]} alt="course-img" className='w-16 h-16 rounded-lg object-cover shadow-sm' />
              <div>
                <div className='font-semibold text-base'>{booking.room.hotel.name}</div>
              </div>
            </div>
            {/* Payment Status & Pay Now */}
            <div className='flex flex-col items-center md:items-center'>
              <span className={`font-semibold text-base ${booking.isPaid ? 'text-green-600' : 'text-red-500'}`}>
                {booking.isPaid ? 'Paid' : 'Unpaid'}
              </span>
              {!booking.isPaid && (
                <button className='mt-2 px-5 py-1.5 text-xs border border-indigo-400 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-all shadow-sm'>
                  Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyBookings