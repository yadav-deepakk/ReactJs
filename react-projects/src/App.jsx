import { BrowserRouter, Routes, Route } from "react-router-dom"
import 'animate.css';
import Home from "./pages/Home"
import BirthdayApp from "./pages/BirthdayApp";
import ToursApp from "./pages/ToursApp";
import Reviews from "./pages/Reviews";
import Accordian from "./pages/Accordian";
import Menu from "./pages/Menu";
import Tabs from "./pages/Tabs";
import Slider from "./pages/Slider";
import Lorem from "./pages/Lorem";
import Gradient from "./pages/Gradient";
import Grocery from "./pages/Grocery";
import NavBar from "./pages/NavBar";
import SidebarModal from "./pages/SidebarModal";
import CartPage from "./pages/CartPage";
import {CartContextProvider} from "./context/CartContext";

const App = () => {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/birthday" element={<BirthdayApp />}/>
        <Route path="/tours" element={<ToursApp />}/>
        <Route path="/reviews" element={<Reviews />}/>
        <Route path="/accordian" element={<Accordian />}/>
        <Route path="/menu" element={<Menu />}/>
        <Route path="/tabs" element={<Tabs />}/>
        <Route path="/slider" element={<Slider />}/>
        <Route path="/lorem" element={<Lorem />}/>
        <Route path="/gradient" element={<Gradient />}/>
        <Route path="/grocery" element={<Grocery />}/>
        <Route path="/nav" element={<NavBar />}/>
        <Route path="/sidebar" element={<SidebarModal />}/>
        <Route path="/stripe-menu" element={<SidebarModal />}/>
        <Route path="/cart" element={
          <CartContextProvider>
            <CartPage />
          </CartContextProvider>
        }/>
      </Routes>
    </BrowserRouter>
  )
  
}       

export default App