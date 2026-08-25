import { useEffect, useState } from "react"

const Menu = () => {

  const menuItems = [
		{img: "https://upload.wikimedia.org/wikipedia/commons/3/3c/BadamMilk.JPG",tittle: "Badam Milkshake", price: "80.00", text: "", tags:"dinner"}, 
		{img: "https://storage.needpix.com/rsynced_images/dosa-2069313_1280.jpg",tittle: "Dosa", price: "110.00", text: "", tags:"breakfast,lunch"}, 
		{img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpng.pngtree.com%2Fthumb_back%2Ffw800%2Fbackground%2F20230613%2Fpngtree-plate-full-of-fried-rice-with-veggies-and-spices-image_2930872.jpg&f=1&nofb=1&ipt=73ac5631ddd30df5183ae904b55536cdbaa4e37514261cb6361bf9eb33e97be7",tittle: "Fried Rice", price: "120.00", text: "", tags:"lunch"}, 
		{img: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Pineapple_Juice_fruits-465832.jpg",tittle: "Mixed Fruit Juice", price: "100.00", text: "", tags:"breakfast"}, 
		{img: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Kerala_Veg_Meals.jpg",tittle: "Full Meal", price: "150.00", text: "", tags:"lunch,dinner"}, 
		{img: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Matar_Panir_mit_Chapati_-_Mutter_Paneer_with_chapati.jpg",tittle: "Matar Paneer", price: "140.00", text: "", tags:"dinner"}, 
		{img: "https://images.pexels.com/photos/14457500/pexels-photo-14457500.jpeg",tittle: "Noodles", price: "125.00", text: "", tags:"lunch"}, 
		{img: "https://images.pexels.com/photos/3584/healthy-grass-orange-juice-health.jpg",tittle: "Orange Juice", price: "90.00", text: "", tags:"breakfast,lunch"}, 
		{img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-photo%2Fphoto-healthy-tasty-vegetable-rice-fried-rice-plates-table_763111-16793.jpg%3Fw%3D2000&f=1&nofb=1&ipt=3fd83ed26d53ae650b29d4b51a6a7c7d91963f3008fbdfd0f1f905bd64e64479",tittle: "Rice Plate", price: "160.00", text: "", tags:"dinner"}, 
		{img: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Vietnamese_spring_roll.jpg",tittle: "Spring Roll", price: "114.00", text: "", tags:"lunch"}, 
		{img: "https://upload.wikimedia.org/wikipedia/commons/1/10/Water_Pump_Ka_Sharbat_e_Tarbooz.JPG",tittle: "Watermelon Juice", price: "70.00", text: "", tags:"lunch"}, 
	]
  const [ menuList, setMenuList ] = useState(null)

  const handleButtonClick = (buttonIndex, buttonText) => {
    // activate the button 
    setActiveIndex(buttonIndex)

    // filter the menu based on the text present on button
    if(buttonText.toLowerCase() === "all"){
      setMenuList(menuItems); 
      return
    }

    let newItems = menuItems.filter((item) => item.tags.split(",").map(tag => tag.trim()).includes(buttonText))
    setMenuList(newItems); 
  }

  useEffect(()=>{
    const timer = setTimeout(()=>setMenuList(menuItems), 1500)
    return ()=>clearTimeout(timer)
  }, [])

  const buttons = [ "all", ...new Set(menuItems.flatMap(item => item.tags.split(",").map(tag => tag.trim()))) ];
  const [ activeIndex, setActiveIndex ] = useState(0)


  return (
    <div className="w-full min-h-screen bg-amber-50">

      {
        !menuList && 
        <div className="w-full py-10">
          <div className="mx-auto w-8 h-8 border-b-amber-600 border-5 border-amber-400 rounded-full animate-spin"></div>
        </div>
      }

      {
        menuList && 
        <div className="w-ful animate__animated animate__fadeIn animate__faster">
          {/*============ header ===========*/}
          <div className="mx-auto w-6/12 py-6 flex flex-col items-center justify-center">
            <h1 className="font-bold text-2xl text-amber-900 border-b-2 border-slate-500 tracking-wider">Our Menu</h1>
            <div className="mt-4">
              {
                buttons.map((buttonText, index)=>(
                  <button 
                    key={index} 
                    className={`capitalize px-3 py-1 border-y-2 border-amber-600 font-semibold text-sm text-slate-600 cursor-pointer
                      ${index === 0 && "rounded-l-lg border-l-2"} 
                      ${index === buttons.length -1 && "rounded-r-lg border-r-2"}
                      ${activeIndex === index && "bg-amber-600 text-white/80"}`
                    }
                    onClick={()=>handleButtonClick(index, buttonText)}
                  > {buttonText} </button>
                ))
              }
            </div>
          </div>

          {/*====== body =========*/}
          {
            // when items are present in list
            menuList && menuList.length > 0 && 
            <div className="mx-auto w-9/12 grid grid-cols-3 gap-4">
              {
                menuList.map((item, index)=>(
                  <div key={index} className="h-fit border-2 border-amber-300 rounded-lg overflow-hidden">
                    <div>
                      <img className="h-40 w-full" src={item.img} alt={item.tittle} />
                    </div>
                    <div className="py-2 px-4">
                      <h1 className="inline tracking-wider text-xl text-amber-700 font-semibold">{item.tittle}</h1>
                      <p className="inline text-xl text-amber-700 font-semibold float-end">₹{item.price}</p>
                      <hr className="text-amber-500" />
                      <p className="mt-2 text-justify tracking-wide text-sm text-zinc-500">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eveniet, maiores tenetur! Nemo, dignissimos aliquid! Atque iure porro ratione sit, rem molestias esse accusamus impedit enim aliquam temporibus reiciendis, excepturi id?</p>
                    </div>
                  </div>
                ))
              }
            </div>    
          }

          {
            menuList && menuList.length == 0 && 
            <div className="mx-auto">
              <h1 className="text-center text-3xl text-amber-600 font-bold">No items to show</h1>
            </div>
          }
        </div>
      }

    </div>
  )
}

export default Menu