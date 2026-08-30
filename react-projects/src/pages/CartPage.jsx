import { ChevronDown, ChevronUp, Delete, ShoppingCart } from "lucide-react"
import { useContext, useEffect } from "react"
import { CartContext } from "../context/CartContext"
import { data } from "../data/cartData"; 

const CartPage = () => {
  const {setCart} = useContext(CartContext)

  useEffect(()=>{
    setCart(data)
  }, [])

  return (
    <div className="w-full min-h-screen bg-yellow-50">
      <CartNavar />
      <CartBody />
    </div>
  )
}

const CartNavar = () => {
  const {cart} = useContext(CartContext)
  const totalItems = cart.reduce((acc,item) => acc + item.quantity,0)
  return <>
    <div className="w-full h-14 shadow bg-amber-50 px-24 flex items-center justify-between">
      <h1 className="text-2xl font-semibold tracking-wider text-slate-600">useContext</h1>
      <div className="relative w-12 h-12 bg-cyan-50 border-2 border-amber-200 rounded-full">
        <div className="rounded-full w-5 h-5 absolute -right-1 -top-1 text-sm text-white flex items-center justify-center" >
          {
            totalItems > 0 &&
            <span class="relative flex size-5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
              <span class="relative inline-flex size-5 rounded-full bg-amber-500 items-center justify-center">{totalItems>9 ? "9+":totalItems}</span>
            </span>
          }
        </div>
        <ShoppingCart className="m-auto my-2.5 text-slate-700"/>
      </div>
    </div>
  </>
}

const CartBody = () => {
  const {cart, removeItem, increment, decrement, clear} = useContext(CartContext)

  const totalBill = cart.reduce((acc, item) => (acc + item.quantity * item.price), 0)

  return <>
    <div className="w-full">
      {
        // if cart has items
        cart && cart.length > 0 &&
        <div className="w-full mt-4">

          {/* header */}
          <div className="mx-auto max-w-md flex justify-between items-center">
            <h1 className="text-xl text-slate-700 font-semibold capitalize tracking-wider">cart items</h1>
            <button 
              onMouseUp={clear}
              className="text-md px-2.5 py-0.5 capitalize border-2 text-pink-700 tracking-wide border-rose-500 shadow rounded hover:bg-rose-500 hover:text-slate-50 active:scale-95 transition duration-300">
              clear cart
            </button>
          </div>

          {/* cart body */}
          <div className="mx-auto w-full max-w-6/12 px-4 py-2 space-y-2 mt-4 border-2 border-amber-100 rounded">
            {cart.map((item, index) => (
                <div key={index} className="flex justify-between select-none">
                  <div className="flex gap-4">
                    <img className="w-15 h-16 rounded" src={item.image} alt={item.name} />
                    <div>
                      <h1 className="text-lg tracking-wide font-semibold text-slate-700">{item.name}</h1>
                      <p>${item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-center">
                    <ChevronDown onClick={()=>decrement(item.id)} />
                    <h1>{item.quantity}</h1>
                    <ChevronUp onClick={()=>increment(item.id)}/>
                    <button className="ml-2" onClick={()=>removeItem(item.id)}>
                      <Delete className="text-rose-500"/>
                    </button>
                  </div>
                </div>
            ))}
            <hr className="text-amber-300" />
            <div className="flex justify-end">
              <h1>
                Total Bill: &nbsp;
                <span className="text-lg text-slate-600 font-bold">${totalBill.toLocaleString()}</span>
              </h1>
            </div>
          </div>

        </div>
      }

      {
        // if cart is empty
        cart && cart.length === 0 &&
        <div className="w-full text-center">
          <h2 className="mt-4 text-xl text-slate-600 font-semibold tracking-wider">Cart is Empty</h2>
        </div>
      }
    </div>
  </>
}

export default CartPage