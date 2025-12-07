import React from 'react'

export default function page() {
    const reviews = [
        {
            text: 'Amazing food and super friendly staff. The vibe of the place is just perfect.',
            reviewer: 'RALPH RAULEN'
        },
        {
            text: 'Loved the presentation and the taste. Definitely coming back again.',
            reviewer: 'James L.'
        },
        {
            text: 'A hidden gem! Fresh ingredients and great service.',
            reviewer: 'Olivia Dean'
        },
        {
            text: 'The dishes were packed with flavor, and the team was very welcoming.',
            reviewer: 'Sophia W.'
        },
        {
            text: 'Perfect spot for a casual dinner. Tasty food and good portions.',
            reviewer: 'Ethan H.'
        },
        {
            text: 'Excellent service and amazing food quality. Will be back for sure.',
            reviewer: 'Karim H.'
        },
    ]

  return (
    <div className='gap-10 gap-y-10 grid grid-cols-1 large:grid-cols-3 medium:grid-cols-2 mx-auto mt-5 w-[80%] font-light'>
        {reviews.map((review, index) => (
            <div className='relative bg-neutral-50 shadow-md px-12 py-4 border border-neutral-400 rounded-lg' key={index}>
                <div className='-top-4 left-[43%] absolute bg-neutral-100 px-4 py-2 border border-neutral-400 rounded-full'>
                    {index+1}
                </div>
                <div className='flex flex-col gap-2 mt-4 mb-2 text-lg text-center'>
                    <p className='font-normal'>
                       {review.text} 
                    </p>

                    <span className='uppercase'>
                        - {review.reviewer} 
                    </span>
                </div>
            </div>
        ))}
    </div>
  )
}
