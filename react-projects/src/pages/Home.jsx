import { Link } from "react-router-dom"

const Home = () => {

  const arrOfProjects = [
    {label: "birthdays", link: "/birthday"}, 
    {label: "tours", link: "/tours"}, 
    {label: "reviews", link: "/reviews"}, 
    {label: "accordian", link: "/accordian"}, 
    {label: "menu", link: "/menu"}, 
    {label: "tabs", link: "/tabs"}, 
    {label: "slider", link: "/slider"}, 
    {label: "lorem", link: "/lorem"}, 
    {label: "gradient", link: "/gradient"}, 
    {label: "grocery", link: "/grocery"}, 
    {label: "navbar", link: "/nav"}, 
    {label: "sidebar", link: "/sidebar"}, 
    {label: "stripe-menu", link: "/stripe-menu"}, 
    {label: "cart", link: "/cart"}, 
    {label: "cocktail", link: "/cocktail"}, 
  ]

  return (
    <div>

      <section className="w-full flex-row flex items-center justify-center gap-12 py-14 px-28 bg-slate-200 text-slate-300">
        <div className="w-6/12 space-y-3">
          <h1 className="text-3xl text-white font-semibold tracking-wide">
            <span className="bg-blue-500 text-white/80 px-4 py-1 border border-white/50 rounded-sm">
            React Projects</span>  
          </h1>
          <p className="text-justify text-slate-800 tracking-wide">
            Projects are the most practical way to learn any language, and <b className="text-base font-semibold text-blue-700 underline tracking-wider">React</b> is no exception.
            Solidify your knowledge of React by creating these cool projects.
          </p>
          <button className="px-12 py-2 bg-cyan-300 text-xl font-semibold text-black/60 rounded-sm border-2 border-blue-300 hover:shadow-sm active:scale-95 animate__animated animate__pulse animate__infinite animate__delay-2s">
            Join Now
          </button>
        </div>
        <div className="w-6/12">
          <img className="h-76 w-full rounded-sm" src="https://i0.wp.com/picjumbo.com/wp-content/uploads/beautiful-nature-mountain-scenery-with-flowers-free-photo.jpg?w=2210&quality=70" alt="flowerß" />
        </div>
      </section>


      <section className="w-full min-h-12 h-fit py-12 bg-slate-300 flex flex-col items-center justify-center">
        <div className="mb-12">
          <h1 className="pb-1 text-4xl font-bold tracking-wider text-black/90 border-b-2 border-blue-400">
            Projects
          </h1>
        </div>
        
        <div className="w-9/12 grid grid-cols-3 gap-8">
          {
            arrOfProjects.map((item, index) => (
              <Link to={item.link} key={index} className="px-4 py-6 bg-cyan-100 border border-slate-50 rounded-sm shadow hover:shadow-xl hover:scale-102 transition duration-300"> 
                <p className="capitalize tracking-wider text-2xl font-semibold text-center">
                  {index +1} {item.label}
                </p>
              </Link>
            ))
          }
        </div>

      </section>


      <section className="w-full min-h-2 h-fit py-2 text-center bg-slate-700">
          <p className="text-sm text-white/70 tracking-wider">
            &copy; &nbsp;
            { new Date().getFullYear() }
            &nbsp; all rights are reserved
          </p>
      </section>

    </div>
  )
}

export default Home