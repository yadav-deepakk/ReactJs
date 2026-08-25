import { ChevronsRight, Loader } from "lucide-react"
import { useEffect, useState } from "react"

const Tabs = () => {

  const apiUrl = "https://www.course-api.com/react-tabs-project"
  const [jobs, setJobs] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleIndexChange = (index) => setActiveIndex(index);

  const fetchJobs = () => {
    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        console.log("jobs: ", data)
        setJobs(data)
      })
      .catch(err => console.log("error in fetching jobs: ", err))
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  if(!jobs) {
    return <>
      <div className="w-full min-h-screen bg-pink-50">
        <div className="flex justify-center w-full min-h-screen bg-pink-50 py-8">
          <Loader className="text-pink-500 w-8 h-8 animate-spin" />
        </div> 
      </div>
    </>
  }

  const {id, title, order, company, dates, duties} = jobs[activeIndex]

  return (
    <div className="py-8 w-full min-h-screen bg-pink-50">
      {
        jobs && jobs.length > 0 &&
        <>
          <div className="mx-auto w-4/5 flex justify-center bg-mauve-50 min-h-12 h-fit p-8 gap-4">
            <div className="">
              {
                jobs.map((job, index) => (
                  <div 
                    key={job.id} 
                    className={`py-2 px-4 border-l-4 cursor-pointer font-semibold hover:text-pink-800 tracking-wider
                      ${activeIndex === index ? "border-pink-600 text-pink-600 border-l-4 border-l-pink-500" : "border-l-transparent"}`
                    }
                    onClick={()=>handleIndexChange(index)}
                  >{job.company}</div>
                ))
              }
            </div>
            <div className="space-y-2 border-2 border-slate-50 rounded-xl">
              <h1 className="text-4xl font-semibold text-zinc-700">{title}</h1>
              <h3 className="bg-teal-500 text-white tracking-wider font-semibold w-fit py-2 px-3 rounded-lg">{company}</h3>
              <p className="text-slate-500">{dates}</p>
              {
                duties.map((item, index)=>(
                  <div key={index} className="flex items-center justify-center">
                    <div className="flex items-center justify-center w-12 h-12 px-2">
                      <ChevronsRight className="text-teal-600 font-bold"/>
                    </div>
                    <p className="inline text-slate-700 tracking-wide text-justify">{item}</p>
                  </div>
                ))
              }
            </div>
          </div>
        </>

      }

    </div>  
  )
}

export default Tabs