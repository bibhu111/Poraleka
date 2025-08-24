import React from 'react';
import { useClerk, UserButton } from '@clerk/clerk-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../Context/AppContext';

const BookIcon = () => (
    <svg className="w-4 h-4 text-gray-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4" />
    </svg>
);

const Navbar = () => {
    const [open, setOpen] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    const { openSignIn } = useClerk();
    const location = useLocation();

    const { user, navigate, isOwner } = useAppContext();

    React.useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > window.innerHeight - 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Home', to: '/' },
        { name: 'Courses', to: '/courses' },
        { name: 'Blog', to: '/blog' },
        { name: 'About Us', to: '/about' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-30 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 transition-all duration-300
                ${isScrolled ? 'bg-white/80 shadow-lg backdrop-blur-md' : 'bg-white/40 backdrop-blur-md'}
            `}
            style={{ borderBottom: '1px solid #e5e7eb' }}
        >
            <Link to="/" className="flex items-center gap-2">
                <img src="/pencil-logo.png" alt="Edtech Logo" className="h-10 w-10 object-contain rounded-lg shadow" />
                <span className="ml-2 font-bold text-xl text-indigo-600 tracking-wide">EduMart</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8">
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.to}
                        className={`relative pb-1 font-medium transition-colors duration-200
                            ${location.pathname === item.to
                                ? 'text-indigo-700 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-indigo-600 after:rounded-full'
                                : 'text-gray-700 hover:text-indigo-600 after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-indigo-400 hover:after:w-full after:transition-all after:duration-300'}
                        `}
                    >
                        {item.name}
                    </Link>
                ))}

                <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-200 px-3 rounded-full bg-white/70 shadow-inner">
                    <input
                        className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
                        type="text"
                        placeholder="Search products"
                    />
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                <div className="relative cursor-pointer">
                    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full flex items-center justify-center shadow">3</span>
                </div>

                {user ? (
                    <UserButton>
                        <UserButton.MenuItems>
                            <UserButton.Action label="My Bookings" labelIcon={<BookIcon />} onClick={() => navigate('/my-bookings')} />
                        </UserButton.MenuItems>
                    </UserButton>
                ) : (
                    <button
                        onClick={openSignIn}
                        className="cursor-pointer px-8 py-2 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 transition text-white rounded-full shadow font-semibold"
                    >
                        Login
                    </button>
                )}

                {isOwner && (
                    <Link to="/owner" className="dashboard-btn">
                        Dashboard
                    </Link>
                )}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="sm:hidden">
                <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="21" height="1.5" rx=".75" fill="#426287" />
                    <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                    <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
                </svg>
            </button>

            {/* Mobile Menu */}
            <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-white/90 backdrop-blur-md shadow-lg py-4 flex-col items-start gap-2 px-5 text-sm md:hidden rounded-b-xl`}>
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.to}
                        className={`block w-full py-2 px-2 rounded transition font-medium ${
                            location.pathname === item.to
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'hover:bg-indigo-50 hover:text-indigo-600'
                        }`}
                        onClick={() => setOpen(false)}
                    >
                        {item.name}
                    </Link>
                ))}
                <button
                    onClick={openSignIn}
                    className="cursor-pointer px-6 py-2 mt-2 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 transition text-white rounded-full text-sm font-semibold w-full"
                >
                    Login
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
