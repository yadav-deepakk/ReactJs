import { Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

const Grocery = () => {

  const [item, setItem] = useState("")
  const [groceryList, setGroceryList] = useState(() => {
    const list = localStorage.getItem("groceryList")
    return list ? JSON.parse(list) : []
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    addItem(item)
    setItem("")
  }

  const addItem = (name) => {
    const obj = {
      id: crypto.randomUUID(),
      checked: false, 
      itemName: name
    }
    setGroceryList([...groceryList, obj])
    toast.success(`Item ${name} added`, {position: "top-center", autoClose:2000})
  }

  const removeItem = (id, name) => {
    let newList = groceryList.filter((item) => item.id !== id)
    setGroceryList(newList)
    toast.success(`Item ${name} Removed`, {position: "top-center", autoClose:2000})
  }

  const checkMarkGrocery = (id) => {
    let updatedList = groceryList.map((item) => {
      if(item.id === id){
        return {
          ...item, 
          checked: !item.checked
        }
      }
      return item; 
    })
    setGroceryList(updatedList)
  }

  useEffect(()=>{
    localStorage.setItem("groceryList", JSON.stringify(groceryList))
  }, [groceryList])

  return (
    <div className="w-full min-h-screen bg-pink-50 flex justify-center py-18">

      <div className="py-2 lg:w-5/12 bg-white shadow-md h-fit">
        <h1 className="text-center text-2xl text-slate-700 font-semibold border-pink-300">Grocer Bud</h1>

        {/* form will appear here */}
        <div>
          <form action="" className="text-center" onSubmit={handleSubmit}>
            <input type="text" value={item} onChange={(e)=>setItem(e.target.value)} required className="inline mt-2 w-[350px] border rounded-l-lg border-pink-200 pl-4 py-2 focus:outline-pink-300" placeholder="type item name" />
            <input type="submit" className="inline px-4 py-2 bg-pink-500 text-white shadow rounded-r-lg active:bg-pink-600 active:shadow-none" value="Add" />
          </form>
        </div>

        {/* items here */}
        <div className="mt-4">
          {
            groceryList.map((item,index)=>(
              
                <div key={index} className={`${index%2===0 && 'bg-slate-100'} flex items-center justify-around px-4 py-2 w-full border-b border-t border-indigo-50`}>
                  <div className="flex gap-3 capitalize">
                    <input className="inline" id={`checkbox${item.id}`} type="checkbox" onChange={() => checkMarkGrocery(item.id)} checked={item.checked}/>
                    {
                      item.checked ? 
                        <label htmlFor={`checkbox${item.id}`}><s>{item.itemName}</s></label>
                        :<label htmlFor={`checkbox${item.id}`}><p>{item.itemName}</p></label>
                    }
                  </div>
                  <Trash2 className="inline" onClick={()=>removeItem(item.id, item.itemName)}/>
                </div>
              
            ))
          }
        </div>
      </div>

    </div>
  )
}

export default Grocery