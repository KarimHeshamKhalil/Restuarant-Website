import React from 'react'

export default function ReservartionsForm() {
  return (
    <form className='shadow-md mx-auto px-12 py-6 rounded-md w-[600px]'>
        <h1 className='mb-5 text-4xl'>BOOK A TABLE</h1>

        <div className='flex flex-col mb-4'>
            <label className='mb-1 font-light' htmlFor="name">YOUR NAME</label>
            <input className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none placeholder:text-black' type="text" placeholder='ex: Karim Hesham' />
        </div>

        <div className='bg-neutral-400 mb-2 h-[1px]'></div>

        <div className='flex flex-col mb-4'>
            <label className='mb-1 font-light' htmlFor="name">NUMBER OF SEATS</label>
            <input className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none placeholder:text-black' type="number" min={1} max={10} placeholder='minimum is 1 | maximum is 10' />
        </div>

        <div className='bg-neutral-400 mb-2 h-[1px]'></div>

        <div className='flex flex-col mb-4'>
            <label className='mb-1 font-light' htmlFor="name">DATE</label>
            <input className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none' type="date" />
        </div>

        <div className='bg-neutral-400 mb-2 h-[1px]'></div>

        <div className='flex flex-col mb-4'>
            <label className='mb-1 font-light' htmlFor="name">LOCATION</label>
            <select className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none' name="Branch" id="braches">
                <option value="cairo">Cairo</option>
                <option value="nyc">NYC</option>
                <option value="london">London</option>
            </select>
        </div>

        <div className='bg-neutral-400 mb-4 h-[1px]'></div>

        <div className='flex justify-center items-center'>
            <button className='bg-neutral-900 hover:bg-white shadow-sm mx-auto px-7 py-2 rounded-sm text-white hover:text-neutral-900 transition-all duration-200 ease-in-out cursor-pointer'>
                BOOK
            </button>
        </div>
    </form>
  )
}
