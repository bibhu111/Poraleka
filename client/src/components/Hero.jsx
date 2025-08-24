import React, { useEffect } from 'react'

const Hero = () => {
  useEffect(() => {
    if (!document.getElementById('j8yuECA-odGvoQQW2jPZb')) {
      const script = document.createElement('script');
      script.src = "https://www.chatbase.co/embed.min.js";
      script.id = "j8yuECA-odGvoQQW2jPZb";
      script.setAttribute("domain", "www.chatbase.co");
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.jpg")] bg-no-repeat bg-cover bg-center h-screen'>
      <h1 className='text-4xl font-playFair md:text-5xl font-bold '>Studying Online is now <br /> much easier</h1>
      <p className='py-3 mt-4 rounded-full text-white'>EduMart is an interesting platform that will teach <br /> you in more an interactive way</p>
      <button
        className='bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:scale-105 flex items-center gap-2'
        style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)' }}
        onClick={() => {
          if (window.chatbase) window.chatbase('open');
        }}
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 0 1-4-.8l-4.28 1.07a1 1 0 0 1-1.22-1.22l1.07-4.28A7.77 7.77 0 0 1 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
        </svg>
        Chat with us
      </button>
    </div>
  )
}

export default Hero