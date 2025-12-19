'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { IoMdMenu } from "react-icons/io";
import { useEffect, useState } from 'react';

const Navbar = () => {
    const pathname = usePathname()
    const [showMenu, setShowMenu] = useState(false)

    useEffect(() => {
        setShowMenu(false)
    }, [pathname])

    

  return (
    <div className='flex justify-between items-center lg:px-20 md:px-15 px-10 py-5 border-b  shadow-sm'>
        {/* ------------ Left side ---------- */}
        <div className='flex items-center'>
            <Link href='/' className="flex gap-2 text-black items-center">
            <Image src={"/vercel.svg"} alt="Logo" width={40} height={40} className='bg-black rounded-full p-3'/>
            <span className='font-bold lg:text-base text-sm uppercase'>Vercel Jobs</span>
            </Link>
        </div>

        <div className='items-center flex lg:gap-6 md:gap-4 uppercase font-semibold lg:text-sm text-xs'>
            <div className="items-center text-gray-500 lg:gap-6 md:gap-4 md:flex hidden">
                <Link className={`hover:text-black transition-all duration-300 hover:underline ${pathname == '/jobs' ? 'text-black underline' : ''} `} href={"/jobs"}  >Browse Jobs</Link>
                <Link className={` hover:text-black transition-all duration-300 hover:underline ${pathname == '/jobs/post' ? 'text-black underline' : ''}`} href={"/jobs/post"}>Post a Job</Link>
                <Link className={` hover:text-black transition-all duration-300 hover:underline ${pathname == '/dashboard' ? 'text-black underline' : ''}`} href={"/dashboard"}>Dashboard</Link>
                
            </div>

            <div className="flex gap-4 ">
                <Link className=" bg-black text-white rounded-md p-2 md:w-30 w-20 lg:text-sm text-xs  text-center hover:scale-105 transition-all duration-300" href={"/auth/signin"}>Sign In</Link>
                <div className="">
                    <IoMdMenu className='flex text-black text-3xl md:hidden  ' onClick={() => setShowMenu(!showMenu)}/>

                    <div className={`${ showMenu ? "bg-white absolute flex-col gap-2 p-6 w-45 right-15 translate-y-5 rounded-md shadow-sm text-black flex" : "hidden"}`}>
                        <Link className={`hover:text-black transition-all duration-300 hover:underline border-b border-gray-200 py-2 ${pathname == '/jobs' ? 'text-black underline' : ''} `} href={"/jobs"}  >Browse Jobs</Link>
                        <Link className={` hover:text-black transition-all duration-300 hover:underline border-b border-gray-200 py-2  ${pathname == '/jobs/post' ? 'text-black underline' : ''}`} href={"/jobs/post"}>Post a Job</Link>
                        <Link className={` hover:text-black transition-all duration-300 hover:underline  py-2  ${pathname == '/dashboard' ? 'text-black underline' : ''}`} href={"/dashboard"}>Dashboard</Link>
                    </div>
                </div>
            </div>
        </div>

        
    </div>
  )
}

export default Navbar