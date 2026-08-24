import { useEffect, useState } from "react"

const ToursApp = () => {

  // let toursList = [
    //   {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Faifreeimages.com%2Fwp-content%2Fuploads%2F2023%2F01%2Fcolorvivo_nature_wallpapers_for_the_computer_0dad093f-5a67-4e53-bc8c-1b3579e6eb65-2048x1365.jpg&f=1&nofb=1&ipt=f4b5adee63595d80af613d9b6b477619cc1857e98e0a815101393652ad21b519", title:"Best of Paris in 7 Days Tour", desc:"Paris is synonymous with the finest things that culture can offer — in art, fashion, food, literature, and ideas. On this tour, your Paris-savvy Rick Steves guide will immerse you in the very best of the City of Light: the masterpiece-packed Louvre and Orsay museums, resilient Notre-Dame Cathedral, exquisite Sainte-Chapelle, and extravagant Palace of Versailles. You'll also enjoy guided neighborhood walks through the city's historic heart as well as quieter moments to slow down and savor the city's intimate cafés, colorful markets, and joie de vivre. Join us for the Best of Paris in 7 Days!", price: "1995"},
    //   {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Fhd%2Fnature-landscape-pictures-hg4ndx87jp1rsvth.jpg&f=1&nofb=1&ipt=cf214c0fde6253af45a51ca806ba2cd375588264978fadea1e0b553bd125aca6", title:"Best of Ireland in 14 Days Tour", desc:"Rick Steves' Best of Ireland tour kicks off with the best of Dublin, followed by Ireland's must-see historical sites, charming towns, music-filled pubs, and seaside getaways — including Kinsale, the Dingle Peninsula, the Cliffs of Moher, the Aran Islands, Galway, Connemara, Giant's Causeway, and the compelling city of Belfast. All along the way, Rick's guides will share their stories to draw you in to the Emerald Isle, and the friendliness of the people will surely steal your heart. Join us for the Best of Ireland in 14 Days!", price:"3895"},
    //   {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.shutterstock.com%2Fshutterstock%2Fphotos%2F2198245029%2Fdisplay_1500%2Fstock-photo-autumn-nature-landscape-lake-bridge-in-fall-forest-path-way-in-gold-woods-romantic-view-image-2198245029.jpg&f=1&nofb=1&ipt=d431ff500846310ff1faa3ff686cbdcf4cf5c1f5213ac0569986c77be6438424", title:"Best of Salzburg & Vienna in 8 Days Tour", desc:"Let's go where classical music, towering castles, and the-hills-are-alive scenery welcome you to the gemütlichkeit of Bavaria and opulence of Austria's Golden Age. Your Rick Steves guide will bring this region's rich history and culture to life in festive Munich, Baroque Salzburg, sparkling Lake Hallstatt, monastic Melk, the blue Danube, and royal Vienna — with cozy villages and alpine vistas all along the way. Join us for the Best of Munich, Salzburg & Vienna in 8 Days!", price:"2689"},
    //   {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstorage.georgia.travel%2Fimages%2Fnature-of-georgia.webp&f=1&nofb=1&ipt=81818019394d13d824c17befb018efc4230ffcc5199c3b605f3be83ebe062745", title:"Best of Rome in 7 Days Tour", desc:"Our Rome tour serves up Europe's most intoxicating brew of dazzling art, earth-shaking history, and city life with style. On this Rome vacation, your tour guide will resurrect the grandeur of ancient Rome's Colosseum, Forum, Pantheon, and nearby Ostia Antica. From the Renaissance and Baroque eras, you'll marvel at St. Peter's Basilica, the Vatican Museums, Sistine Chapel, and Borghese Gallery. You'll also enjoy today's Rome, with neighborhood walking tours, memorable restaurants, and time to explore on your own. Join us for the Best of Rome in 7 Days!", price:"2110"},
    //   {img:"https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fgetwallpapers.com%2Fwallpaper%2Ffull%2Fa%2F3%2F3%2F857453-latest-nature-wallpapers-2018-hd-3840x2160-for-windows-7.jpg&f=1&nofb=1&ipt=cc060964ddab4e4b97d8c23ea5fd8f1f037519d61d6ed7ffb259d18df6a28ddb", title:"Best of Poland in 10 Days Tour", desc:"Starting in the colorful port city of Gdańsk, you'll escape the crowds and embrace the understated elegance of ready-for-prime-time Poland for 10 days. With an expert Rick Steves guide at your side, you'll experience mighty Malbork castle, the cobbly-cute village of Toruń, Poland's contemporary capital of Warsaw, the spiritual Jasna Góra Monastery, and charming Kraków — Poland's finest city. In this land of surprises — so trendy and hip, yet steeped in history — there's so much to discover. Join us for the Best of Poland in 10 Days!", price:"2990"},
    // ]
    
  const apiUrl = "https://www.course-api.com/react-tours-project"; 
  const [list, setList] = useState(null)
  const [ refreshCount, setRefreshCount ] = useState(0)

  const removeTour = (removeIndex) => {
    let newTourList = list.filter((item, index) => index !== removeIndex)
    setList(newTourList)
  }

  const refresh = () => {
    setList(null)
    setRefreshCount(refreshCount +1)
  }

  const fetchToursList = () => {
    fetch(apiUrl)
      .then((response)=>response.json())
      .then((data)=>{ 
        console.log("data: ", data) 
        setList(data)
      }).catch( err => console.log("error in fetching data : ", err))
  }

  useEffect(() => {
    fetchToursList()
  }, [refreshCount]);

  if(!list) {
    return <div className="flex flex-col items-center justify-center pt-8">
      <div className="w-8 h-8 border-4 border-teal-200 border-b-teal-500 animate-spin rounded-full"></div>
    </div>
  }

  return (
    <>
      {
        list && list.length > 0 &&
        <div className="flex flex-col items-center justify-center py-8">
          <h1 className="text-3xl text-teal-600 font-semibold tracking-wider border-b-2 border-teal-300">
            List Of Tours
          </h1>
          <div className="px-32 mt-8 w-full min-h-12 grid grid-cols-3 gap-4 animate__animated animate__fadeIn">
            {
              list.map((item, index) => (
                <ToursCard key={index} item={item} index={index} removeTour={removeTour} />
              ))
            }
          </div>
        </div>
      }

      {
        list && list.length === 0 && 
        <div className="flex flex-col items-center justify-center pt-8">
          <h1 className="text-3xl text-teal-400 font-semibold tracking-wider">
            No tours to show
          </h1>
          <button 
            onClick={refresh}
            className="mt-4 px-8 py-1 text-base border-2 border-teal-500 rounded tracking-wide font-semibold text-teal-500 hover:bg-teal-500 hover:text-white/90 hover:shadow active:scale-95">
            Refresh
          </button>
        </div>
      }
    </>
  )
}

const ToursCard = (props) => {

  const [show, setShow] = useState(false)

  const handleShow = () => {
    setShow(!show)
  }

  return <>
    <div className="bg-teal-50 border-teal-100 border-2 rounded-lg overflow-hidden h-fit">
      <div className=""><img className="w-full h-70 bg-slate-50 border-none rounded-t-lg" src={props.item.image} alt="" /></div>
      <div className="px-2 py-4 space-y-2">
        <h1 className="text-xl text-teal-500 font-semibold">{props.item.name}</h1>
        <div>
          <p className="inline text-base text-slate-600">{
            show ? props.item.info : props.item.info.slice(0,180) + "... "
          }</p>
          <button className="inline text-sm text-teal-600 underline font-semibold" onClick={handleShow}> {show ? "Show Less" : "Show More"}</button>
        </div>
        <button onClick={()=>props.removeTour(props.index)} className="w-full px-4 py-1 bg-teal-200 rounded-lg text-teal-900 hover:shadow-lg active:scale-95">Not Interested</button>
      </div>
    </div>
  </>
}

export default ToursApp