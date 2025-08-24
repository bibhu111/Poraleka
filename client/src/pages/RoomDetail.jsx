import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { roomsDummyData } from '../assets/assets'

const RoomDetail = () => {
  const { id } = useParams()
  const [room, setRoom] = useState(null)
  const [mainImage, setMainImage] = useState(null)

  useEffect(() => {
    const room = roomsDummyData.find(room => room._id === id)
    room && setRoom(room)
    room && setMainImage(room.images[0])
  }, [id])

  // Hardcoded descriptions for demo
  const descriptions = {
    "67f76393197ac559e4089b72": "Master web development from scratch, including HTML, CSS, JavaScript, React, and backend basics.",
    "67f76393197ac559e4089b74": "Start your Python journey with beginner-friendly lessons and hands-on projects.",
    "67f76393197ac559e4089b75": "Dive into data science: analysis, visualization, and machine learning essentials."
  }

  // Common course data
  const roomCommonData = [
    {
      title: "Course Price",
      description: `$${room?.pricePerNight || room?.price}`,
    },
    {
      title: "Course Hours",
      description:
        room?._id === "67f76393197ac559e4089b72" ? "40 hours"
        : room?._id === "67f76393197ac559e4089b74" ? "25 hours"
        : room?._id === "67f76393197ac559e4089b75" ? "50 hours"
        : "N/A",
    },
    {
      title: "Level",
      description:
        room?._id === "67f76393197ac559e4089b72" ? "Intermediate"
        : room?._id === "67f76393197ac559e4089b74" ? "Beginner"
        : room?._id === "67f76393197ac559e4089b75" ? "Advanced"
        : "All Levels",
    }
  ];

  // Example syllabus (roadmap)
  const syllabus = room?.syllabus || [
    "Introduction & Setup",
    "Core Concepts",
    "Hands-on Project",
    "Assessment & Certification"
  ];

  // Example facilities
  const facilities = [
    { icon: "🎓", label: "Certificate of Completion" },
    { icon: "⏰", label: "Lifetime Access" },
    { icon: "📱", label: "Access on Mobile & TV" },
    { icon: "💬", label: "Q&A Support" }
  ];

  return room && (
    <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>
      {/* Title and Price aligned horizontally */}
      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <h1 className='text-3xl md:text-4xl font-playFair'>{room.hotel.name}</h1>
        <p className='text-2xl font-semibold text-indigo-700 mt-2 md:mt-0'>${room.pricePerNight || room.price}</p>
      </div>

      {/* Description */}
      <div className="mt-4 mb-8">
        <p className="text-lg text-gray-700">
          {descriptions[room._id] || "Explore this course and boost your skills with expert-led content and hands-on projects."}
        </p>
      </div>

      {/* Main Image */}
      <div className='flex flex-col lg:flex-row mt-6 gap-6'>
        <img src={mainImage} alt="Room" className='w-full rounded-xl shadow-lg object-cover' />
      </div>

      {/* Common Data */}
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {roomCommonData.map((spec, index) => (
          <div key={index} className='flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl shadow'>
            <p className='text-base font-semibold'>{spec.title}</p>
            <p className='text-gray-500'>{spec.description}</p>
          </div>
        ))}
      </div>

      {/* Syllabus Roadmap */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4 text-indigo-700">Course Roadmap</h2>
        <ol className="relative border-l-2 border-indigo-300 ml-4">
          {syllabus.map((step, idx) => (
            <li key={idx} className="mb-8 ml-6">
              <span className="absolute -left-4 flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-full ring-4 ring-white text-white font-bold">
                {idx + 1}
              </span>
              <p className="text-lg font-medium text-gray-900">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Facilities */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4 text-indigo-700">Facilities</h2>
        <div className="flex flex-wrap gap-6">
          {facilities.map((facility, idx) => (
            <div key={idx} className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-lg shadow text-indigo-700">
              <span className="text-2xl">{facility.icon}</span>
              <span className="font-medium">{facility.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RoomDetail