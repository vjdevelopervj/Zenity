import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Searching for:', searchQuery);
    }
    
    return (
        <header className="w-full py-5 px-40">
            <nav className="text-white flex justify-between items-center">
                <div className="flex justify-between items-center gap-10">
                    <div id="logo">
                        <Link to="/" className="font-poppins text-3xl font-black uppercase italic">Zenity</Link>
                    </div>
                    <menu className="text-gray-400 flex gap-5">
                        <Link to="/" className={`${isActive('/') ? 'text-fuchsia-300' : 'hover:text-fuchsia-300 transition-all ease-in-out duration-300'}`}>Beranda</Link>
                        <Link to="/daftar" className={`${isActive('/daftar') ? 'text-fuchsia-300' : 'hover:text-fuchsia-300 transition-all ease-in-out duration-300'}`}>Daftar Anime</Link>
                        <Link to="/anime-terbaru" className={`${isActive('/anime-terbaru') ? 'text-fuchsia-300' : 'hover:text-fuchsia-300 transition-all ease-in-out duration-300'}`}>Anime Tterbaru</Link>
                        <Link to="/batch" className={`${isActive('/batch') ? 'text-fuchsia-300' : 'hover:text-fuchsia-300 transition-all ease-in-out duration-300'}`}>Batch</Link>
                    </menu>
                </div>
                <div className="flex items-center justify-between gap-10">
                    <div className="border border-gray-700 rounded-full overflow-hidden">
                        <input type="text" placeholder="Cari anime atau donghua..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-96 px-5 py-2 bg-inherit" />
                        <button type='submit' className="bg-gradient-to-br from-purple-500 to-fuchsia-500 py-2 px-3  hover:bg-teal-400 transition-all ease-in-out duration-300">
                            <i className='bx  bx-search text-lg'></i>
                        </button>
                    </div>
                    {/* <div className="flex gap-5">
                        <button className="rounded-lg py-2 px-5 hover:text-purple-300 transition-all ease-in-out duration-300">Sign Up</button>
                        <button className="bg-gradient-to-br from-purple-500 to-fuchsia-500 hover:bg-gradient-to-tl hover:from-purple-500 hover:to-fuchsia-500 text-white hover:text-white rounded-lg py-2 px-10 hover:bg-transparent transition-all ease-in-out duration-300">Sign In</button>
                    </div> */}
                </div>
            </nav>
        </header>
    )
}

export default Navbar;