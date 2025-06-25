import React from 'react';
import Link from 'next/link';

const NavBar = () => {
    return (
        <nav className=' w-full justify-items-center z-10'>
            <div className="flex container px-4 md:px-6 lg:px-8 py-6 justify-between">
                <img src='/img/logo-punto-sur.png' className='h-10'/>
                <button className='px-3 py-1.5 rounded border border-primary'>Contacto</button>
            </div>
        </nav>
    );
}

export default NavBar;
