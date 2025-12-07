'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ReservartionsForm() {
    const router = useRouter()
    const [name, setName] = useState('')
    const [numOfSeats, setNumOfSeats] = useState('')
    const [date, setDate] = useState('')
    const [location, setLocation] = useState('cairo')
    const [isReserved, setIsReserved] = useState(false)

    const book = (e) => {
        e.preventDefault()

        const reservation = {
            name,
            numOfSeats,
            date,
            location
        }

        if (Object.values(reservation).some(value => !value)) return

        setIsReserved(true)
    }

    const done = () => {
        router.push('/')
    }

  return (
    <>
        <form className={`shadow-md mx-auto px-12 py-6 rounded-md w-[50%] min-w-[350px] large:w-[600px] ${isReserved && 'hidden'}`}>
            <h1 className='mb-5 text-4xl'>BOOK A TABLE</h1>

            <div className='flex flex-col mb-4'>
                <label className='mb-1 font-light' htmlFor="name">YOUR NAME</label>
                <input value={name} onChange={(e) => setName(e.currentTarget.value)} className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none placeholder:text-black' type="text" placeholder='ex: Karim Hesham' />
            </div>

            <div className='bg-neutral-400 mb-2 h-[1px]'></div>

            <div className='flex flex-col mb-4'>
                <label className='mb-1 font-light' htmlFor="name">NUMBER OF SEATS</label>
                <input value={numOfSeats} onChange={(e) => setNumOfSeats(e.currentTarget.value)} className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none placeholder:text-black' type="number" min={1} max={10} placeholder='minimum is 1 | maximum is 10' />
            </div>

            <div className='bg-neutral-400 mb-2 h-[1px]'></div>

            <div className='flex flex-col mb-4'>
                <label className='mb-1 font-light' htmlFor="name">DATE</label>
                <input value={date} onChange={(e) => setDate(e.currentTarget.value)} className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none' type="date" />
            </div>

            <div className='bg-neutral-400 mb-2 h-[1px]'></div>

            <div className='flex flex-col mb-4'>
                <label className='mb-1 font-light' htmlFor="name">LOCATION</label>
                <select value={location} onChange={(e) => setLocation(e.currentTarget.value)} className='bg-neutral-100 shadow-sm px-4 py-1 rounded-sm focus:outline-none' name="Branch" id="braches">
                    <option value="cairo">Cairo</option>
                    <option value="nyc">NYC</option>
                    <option value="london">London</option>
                </select>
            </div>

            <div className='bg-neutral-400 mb-4 h-[1px]'></div>

            <div className='flex justify-center items-center'>
                <button onClick={e => book(e)} className='bg-neutral-900 hover:bg-white shadow-sm mx-auto px-7 py-2 rounded-sm text-white hover:text-neutral-900 transition-all duration-200 ease-in-out cursor-pointer'>
                    BOOK
                </button>
            </div>
        </form>

        {isReserved && (
            <div className='flex justify-center items-center'>
                <div className='z-50 flex flex-col gap-y-4 shadow-md mx-auto px-10 py-6 rounded-md w-[70%] min-w-[350px] max-w-[800px] font-light text-lg sm:text-xl'>
                    <h2 className='mb-4 text-2xl sm:text-4xl'>
                        YOUR RESERVATION WAS SUCCESSFUL!
                    </h2>
                    <h3 className='border-neutral-400 border-b'>
                        UNDER THE NAME OF : <span className='block sm:inline font-normal'>{name}</span>
                    </h3>
                    <h3 className='border-neutral-400 border-b'>
                        RESERVED NUMBER OF SEATS : <span className='font-normal'>{numOfSeats}</span>
                    </h3>
                    <h3 className='border-neutral-400 border-b'>
                        RESERVED DATE : <span className='block sm:inline font-normal'>{date}</span>
                    </h3>
                    <h3 className='border-neutral-400 border-b'>
                        WHERE WE WILL BE WAITING FOR YOU : <span className='font-normal capitalize'>{location}</span>
                    </h3>

                    <div className='flex justify-center items-center mt-6'>
                        <button onClick={done} className='bg-neutral-900 hover:bg-white hover:shadow-sm px-4 py-1 text-white hover:text-neutral-900 transition-all duration-100 cursor-pointer'>
                            DONE & RETURN
                        </button>
                    </div>
                </div>
            </div>
        )}
        
    </>
  )
}
