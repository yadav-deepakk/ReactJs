import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

const Accordian = () => {

  const faqs = [
    {title:"What’s an FAQ page?", text:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam commodi optio at et dolorum amet provident sequi incidunt temporibus? A eligendi esse iste voluptatem accusantium modi voluptatum debitis consectetur repellendus."}, 
    {title:"Why do FAQs matter?", text:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam commodi optio at et dolorum amet provident sequi incidunt temporibus? A eligendi esse iste voluptatem accusantium modi voluptatum debitis consectetur repellendus."}, 
    {title:"How to make an FAQ page?", text:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam commodi optio at et dolorum amet provident sequi incidunt temporibus? A eligendi esse iste voluptatem accusantium modi voluptatum debitis consectetur repellendus."}, 
    {title:"What is refund policy?", text:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam commodi optio at et dolorum amet provident sequi incidunt temporibus? A eligendi esse iste voluptatem accusantium modi voluptatum debitis consectetur repellendus."}, 
    {title:"Is there any placement guranteed?", text:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam commodi optio at et dolorum amet provident sequi incidunt temporibus? A eligendi esse iste voluptatem accusantium modi voluptatum debitis consectetur repellendus."}, 
  ]

  return (
    <div className="w-full min-h-screen py-4 bg-red-50 flex flex-col items-center justify-center">

      <div className="lg:w-6/12 lg:p-8 mx-auto bg-amber-50 shadow">

        {/* accordian header */}
        <div className="flex flex-col items-center">
          <span className="border-b-2 border-slate-500 text-2xl font-semibold text-slate-800 tracking-wider">Accordian</span>
        </div> 

        {/* accordian body */}
        <div className="w-full mt-4">
          {
            faqs.map((accordian,index)=>(
              <AccordianElement key={index} accordian={accordian} />
            ))
          }
        </div>

      </div>
      
    </div>
  )
}


const AccordianElement = (props) => {
  const [open, setOpen] = useState(false); 
  return <>
    <div className="py-2 rounded-lg mt-3 bg-pink-50 shadow-sm">
      <div className="px-4 flex flex-row justify-between">
        <span className="text-xl font-bold text-slate-700 tracking-wider inline">{props.accordian.title}</span>
        <span className="inline text-slate-800"> 
          {
            open ? <ChevronUp className="w-8 h-8" onClick={()=>setOpen(!open)} /> : <ChevronDown className="w-8 h-8" onClick={()=>setOpen(!open)} />
          }
        </span>
      </div> 
      {
        open && 
        <div className="px-4 border-t-2 border-pink-200 mt-1 text-slate-500">{props.accordian.text}</div>
      }
    </div>
  </>
}

export default Accordian