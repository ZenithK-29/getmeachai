import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-gray-950 text-white h-16 px-4 flex items-center justify-center'>
      <p className='text-center'>
        Copyright &copy; {new Date().getFullYear()} GetMeAChai - All Rights Reserved
      </p>
    </footer>
  )
}

export default Footer
