import React, { useEffect, useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'
import { useAppContext } from '../../Context/AppContext';

const stats = [
  {
    label: 'Total Bookings',
    value: 128,
    icon: (
      <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Total Revenue',
    value: '$4,500',
    icon: (
      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c-4.41 0-8-1.79-8-4V7c0-2.21 3.59-4 8-4s8 1.79 8 4v7c0 2.21-3.59 4-8 4z" />
      </svg>
    ),
  },
  {
    label: 'Active Rooms',
    value: 12,
    icon: (
      <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 10v10a1 1 0 001 1h16a1 1 0 001-1V10M4 10V7a1 1 0 011-1h14a1 1 0 011 1v3M4 10h16" />
      </svg>
    ),
  },
];

const Dashboard = () => {
  const { user, axios } = useAppContext();
  const [summary, setSummary] = useState({ totalCoursesSold: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await axios.get('/api/dashboard/summary');
        if (data.success) {
          setSummary(data);
        }
      } catch (err) {
        // handle error
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, [axios]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <Title align="left" font='outfit' title='Dashboard' subtitle="Monitor your Course Listings,Track enrollments and analyze revenue-all in one place.Stay updated with real time insights to ensure smooth operations." />
        <div className='flex gap-4 my-8'>
          {/* Total Bookings */}
          <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
            <img src={assets.totalBookingIcon} alt="" className='max-sm:hidden h-10' />
            <div className='flex flex-col sm:ml-4 font-medium'>
              <p className='text-blue-500 text-lg'>Total Enrollment</p>
              <p className='text-neutral-400 text-base'>{summary.totalCoursesSold}</p>
            </div>
          </div>
          {/* Total revenue */}
          <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
            <img src={assets.totalRevenueIcon} alt="" className='max-sm:hidden h-10' />
            <div className='flex flex-col sm:ml-4 font-medium'>
              <p className='text-blue-500 text-lg'>Total Revenue</p>
              <p className='text-neutral-400 text-base'>${summary.totalRevenue}</p>
            </div>
          </div>

        </div>
        {/* Recent enrollments */}
        <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
        <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
          <table className='w-full'>
            <thead className='bg-gray-50'>
              <tr>
                <th className='py-3 px-4 text-gray-800 font-medium '>User Name</th>
                <th className='py-3 px-4 text-gray-800 font-medium '>Total Amount</th>
                <th className='py-3 px-4 text-gray-800 font-medium '>Payment Status</th>
              </tr>
            </thead>
            <tbody className='text-sm'>
                {dashboardDummyData.bookings.map((item,index)=>(
                  <tr key={index}>
                      <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                        {item.user.username}
                      </td>
                      <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                        ${item.totalPrice}
                      </td>

                      <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                        <button className={`py-1 px-3 text-xs rounded-full mx-auto ${item.isPaid? 'bg-green-200 text-green-600' : 'bg-amber-200 text-yellow-600'}`}>{item.isPaid? 'Completed': 'Pending '}</button>
                      </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-4 hover:scale-105 transition-transform">
              <div>{stat.icon}</div>
              <div>
                <div className="text-2xl font-semibold">{stat.value}</div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Recent Activity</h2>
          <ul className="space-y-2">
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              New booking received for Room 101.
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Payment of $350 received.
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
              Room 202 marked as cleaned.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;