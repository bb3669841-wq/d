import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
        

  <nav className='bg-amber-500 flex justify-center h-[90px] items-center'>
    <ul className='flex gap-4'>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/Register/signUp">SignUp</Link>
      </li>
      <li>
        <Link href="/Register">SignIn</Link>
      </li>
    </ul>
  </nav>




    </div>
  )
}

export default Navbar