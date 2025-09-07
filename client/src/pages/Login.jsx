import React from 'react'
import { assets } from '../assets/assets'
import { SignIn } from '@clerk/clerk-react'

const Login = () => {
  return (
    <div className='h-screen flex flex-col md:flex-row'>
      <img src={assets.bgImage} alt='' 
      className='absolute top-0 left-0 -z-1 w-full h-full object-cover' />

      <div className='flex flex-col items-start justify-between md:p-10 lg:pl-35'>
        <img src={assets.logo2} alt='Logo' className='h-30 object-contain mt-0' />
          <div className='flex items-center gap-3 mb-4 max-md:mt-10'>
            <img src={assets.landing} alt='' />
          </div>
      </div>
      <div className='flex-1 flex items-center p-6 sm:p-10 ml-10 mt-6'>
        <SignIn />
      </div>
    </div>
  )
}

export default Login