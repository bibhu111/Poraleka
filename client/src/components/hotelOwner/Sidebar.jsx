import React from 'react'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const sidebarLinks = [
  { name: 'Dashboard', path: '/owner', icon: assets.dashboardIcon },
  { name: 'Add Room', path: '/owner/add-room', icon: assets.addIcon },
  { name: 'List Rooms', path: '/owner/list-room', icon: assets.listIcon },
]

const Sidebar = () => {
  return (
    <aside className="md:w-64 w-20 border-r h-full bg-gradient-to-b from-white via-blue-50 to-blue-100 shadow-lg flex flex-col py-6 transition-all duration-300">
      <div className="flex flex-col gap-2">
        {sidebarLinks.map((item, index) => (
          <NavLink
            to={item.path}
            key={index}
            end={item.path === '/owner'}
            className={({ isActive }) =>
              `flex items-center gap-4 py-3 px-4 md:px-8 rounded-l-full transition-all duration-200
              ${isActive
                ? "bg-blue-100 text-blue-700 font-semibold shadow border-l-4 border-blue-600"
                : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"}`
            }
          >
            <img src={item.icon} alt={item.name} className="w-6 h-6" />
            <span className="md:block hidden">{item.name}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar