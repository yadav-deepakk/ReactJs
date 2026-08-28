import { Menu, X } from "lucide-react"
import { useState } from "react"

const SidebarModal = () => {

  const [ isModalOpen, setIsModelOpen ] = useState(false)
  const [ isSidebarOpen, setIsSidebarOpen ] = useState(false)

  return (
    <div>
      <div className="fixed min-w-md border-2 border-slate-200 bg-slate-50 tansition duration-300"
        style={{transform: `translateX(${!isSidebarOpen ? '-100%' : '0%'})`}}
      >
        <Sidebar close={()=>setIsSidebarOpen(false)} />
      </div>
      {
        isModalOpen && 
        <Modal close={()=>setIsModelOpen(false)} />
      }

      <div className="w-full h-15 shadow bg-green-50 flex items-center pl-12">
        <h1 className="text-xl tracking-wide text-slate-500 font-semibold">
          Sidebar and Modal
        </h1>
      </div>

      <div className="min-h-screen flex items-center gap-2 justify-center">
        <button className="p-1.5 border-2 border-green-400 rounded-lg" 
          onClick={()=>setIsSidebarOpen(!isSidebarOpen)}>
          <Menu className="text-green-500"/>
        </button>
        <button className=" px-5 py-2 shadow-lg bg-green-600 text-white/80 text-lg rounded-lg active:shadow-none active:scale-96" 
        onClick={()=>setIsModelOpen(!isModalOpen)}>Modal</button>
      </div>

    </div>
  )
}


const Sidebar = (props) => {
  return <>
    <div className="w-full min-h-screen">
      <X onClick={props.close}/>
    </div>
  </>
}

const Modal = (props) => {
  return <>
  <div className="fixed bg-gray-400/30 w-full h-full flex items-center justify-center backdrop-blur-sm">
    <div className="bg-white opacity-100 w-5/12 h-24 animate__animated animate__fadeInDown animate__faster">
      <div>
        <X onClick={props.close}/>
      </div>
    </div>
  </div>
  </>
}

export default SidebarModal