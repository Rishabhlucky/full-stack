import React from 'react'
import Image from 'next/image';
import logo from "../../../assets/image/logo.jpg";
import Link from 'next/link';


const Navbar = () => {
  return (
    <div className='flex justify-between px-2 py-1 bg-amber-200 items-center'>
       <div>
        <Image src={logo} height={50} alt='logo / image'/>
       </div>
       <ul className='flex justify-between gap-3 pr-4'>
        <Link href="/"><li className='navbar-list'>Home</li></Link>
        <Link href="/auth"><li className='navbar-list'>login/Signup</li></Link>
        <Link href="/dashboard"><li className='navbar-list'>dashboard</li></Link>
        <Link href="/todo"><li className='navbar-list'>Todo</li></Link>
       </ul>
    </div>
  )
}

export default Navbar