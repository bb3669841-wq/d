import React from 'react'
import Head from 'next/head'
import Link from 'next/link'

const Home = () => {
  return (
    <div>

<Head><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" /></Head>


<i className="fa-solid fa-user"></i>
<h1 className='text-center bg-blue-500 text-6xl text-emerald-200'>salom</h1>

<Link href="/about">About</Link>
      
    </div>
  )
}

export default Home