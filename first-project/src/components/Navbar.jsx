import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const navbarLinks = [ 
    {name:"home", link:"/"}, 
    {name:"courses", link:"/courses"}, 
    {name:"contact us", link:"/contactus"}, 
    {name:"about us", link:"/aboutus "}, 
  ]
  return (
    <nav className='w-full h-14 px-16 flex items-center justify-between bg-teal-50 shadow'>
      <div className='flex item-center justify-center gap-2'>
        <img src="./images/logo.png" alt="logo " width={60} className='rounded-full' />
        <div>CodingOTT</div>
      </div>
      <div className='flex space-x-4 capitalize'>
        {
          navbarLinks.map((item, index) => (
            <div key={index}>
              <Link to={item.link}>{item.name}</Link>
            </div>
          ))
        }
      </div>
    </nav>
  )
}

export default Navbar