import { createContext, useState } from "react"

const CartContext = createContext(null)

const CartContextProvider  = ({children}) => {
  const [cart, setCart] = useState([])

  const removeItem = (itemId) => {
    setCart(cart.filter((item) => item.id !== itemId))
  }

  const increment = (itemId) => {
    setCart(
      cart.map(item => (item.id === itemId) ? 
        { ...item, quantity: item.quantity+1 } : item
      )
    )
  }

  const decrement = (itemId) => {
    setCart(
      cart
        .map(item => 
          (item.id===itemId) ? 
          { ...item, quantity: item.quantity -1 } : item
        ).filter(item => item.quantity > 0)
    )
  }

  const clear = () => {setCart([])}

  return (
    <CartContext.Provider 
      value={{
        cart, 
        setCart, 
        removeItem, 
        increment, 
        decrement, 
        clear
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export { 
  CartContext,
  CartContextProvider, 
}
