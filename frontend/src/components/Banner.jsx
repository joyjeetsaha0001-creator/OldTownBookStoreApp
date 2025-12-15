import React from 'react'
import banner from "/Banner2.jpg"

function Banner() {
    return (
        <>
            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10'>
                <div className='w-full md:w-1/2 md:order-1 mt-12 md:mt-32 order-2'>
                    <div className='space-y-10'>
                        <h1 className='text-4xl font-bold'>OldTownBookStore, Welcomes you here to learn something <span className='text-purple-700'>new everyday!!!</span></h1>
                        <p className='text-xl font-medium'>
                            In the heart of the old town stands a bookstore filled with charm, character, and countless tales. Every book on our shelves has been chosen with care — waiting to spark curiosity, comfort, or a little bit of magic.
                        </p>

                        <label className="input validator w-full">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input type="email" placeholder="Email" required />
                        </label>


                    </div>
                    <button className="btn btn-active btn-primary mt-4">Primary</button>

                </div>
                <div className='w-full md:w-1/2 order-1'>
                    <img src={banner} className='w-150 h-120 mt-20 ml-5' alt="" />
                </div>
            </div>
        </>
    )
}

export default Banner;
