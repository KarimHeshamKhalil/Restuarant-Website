import Link from 'next/link'
import React from 'react'


export default function Navigation() {
  return (
    <nav className='flex justify-center items-center text-lg'>
        <Link className='hover:shadow-sm px-2 py-1 rounded-xl transition-all duration-200' href={'/'}>
            HOME
        </Link>

        <Link className='hover:shadow-sm px-2 py-1 rounded-xl transition-all duration-200' href={'/reservations'}>
            RESERVATIONS
        </Link>

        <Link className='hover:shadow-sm px-2 py-1 rounded-xl transition-all duration-200' href={'/reviews'}>
            REVIEWS
        </Link>

        <Link className='hover:shadow-sm px-2 py-1 rounded-xl transition-all duration-200' href={'/social'}>
            SOCIAL
        </Link>
    </nav>
  )
}
