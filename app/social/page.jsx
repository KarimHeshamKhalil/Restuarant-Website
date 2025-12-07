import Link from 'next/link';
import React from 'react'
import { CiInstagram, CiFacebook } from "react-icons/ci";
import { PiTiktokLogoThin } from "react-icons/pi";
import { FaGreaterThan } from "react-icons/fa6";

export default function page() {
    const links = [
        {
            title: 'Instagram',
            to: 'https://www.instagram.com/instagram/?hl=en',
            icon: <CiInstagram className='text-3xl' />
        },
        {
            title: 'Facebook',
            to: 'https://www.facebook.com/facebook',
            icon: <CiFacebook className='text-3xl' />
        },
        {
            title: 'Tiktok',
            to: 'https://www.tiktok.com/',
            icon: <PiTiktokLogoThin className='text-3xl' />
        },
    ]
  return (
    <div className='shadow-md mx-auto px-8 py-6 rounded-md w-[60%] min-w-[350px] max-w-[500px] font-light text-2xl'>
        <h1>LINKS TO OUR SOCIAL MEDIA</h1>

        <div className='bg-neutral-400 my-2 h-[1px]'></div>

        <div>
            {links.map((link, index) => (
                <div key={index}>
                    <div className='flex justify-between items-center py-1 text-2xl'>
                        <div className='flex items-center gap-x-1'>
                            {link.icon}

                            <p>{link.title}</p>
                        </div>

                        <Link target='_blank' className='bg-neutral-900 hover:bg-white hover:shadow-sm px-2.5 py-2.5 rounded-full text-white hover:text-neutral-900 text-sm transition-all duration-100' href={link.to}>
                            <FaGreaterThan />
                        </Link>
                    </div>

                    <div className='bg-neutral-200 my-2 h-[1px]'></div>
                </div>
            ))}
        </div>
    </div>
  )
}
