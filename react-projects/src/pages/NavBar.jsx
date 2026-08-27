import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

const NavBar = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false)

  return (
    <div className="w-full min-h-fit bg-pink-200">

      <div className="p-2.5 md:px-8 lg:px-14 w-full h-fit lg:h-14 shadow bg-slate-100 lg:flex items-center justify-between transition duration-200">

        {/* logo and brandname && hamburger-menu*/}
        <div className="flex items-center justify-between">
          <div className="flex flex-row items-baseline">
            <div className="font-semibold px-1.5 text-2xl bg-amber-600 text-white rounded-md">N</div>
            <div className="ml-0.5 text-amber-600 text-lg font-semibold tracking-wider">avbar</div>
          </div>
          <button className="lg:hidden border-2 border-amber-600 rounded-md p-1" onClick={()=>setIsNavbarOpen(!isNavbarOpen)}>
            {!isNavbarOpen ? <Menu className="text-amber-600" /> : <X className="text-amber-600"/>}
          </button>
        </div>

        {/* menu */}
        <div className={`${!isNavbarOpen ? 'hidden' : 'flex flex-col gap-1 animate__animated animate__fadeInLeft animate__faster'} 
          mt-2 lg:flex lg:flex-row lg:gap-4 font-semibold tracking-wide lg:mt-0`
        }
        >
          <Link to={"#"} className="lg:underline text-amber-700">HOME</Link>
          <Link to={"#"}>SERVICES</Link>
          <Link to={"#"}>ABOUT</Link>
          <Link to={"#"}>CONTACT</Link>
        </div>

      </div>
    </div>
  )
}

export default NavBar