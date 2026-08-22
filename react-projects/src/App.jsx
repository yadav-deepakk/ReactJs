import { BrowserRouter, Routes, Route } from "react-router-dom"
import 'animate.css';
import Home from "./pages/Home"
import BirthdayApp from "./pages/BirthdayApp";
import ToursApp from "./pages/ToursApp";
import Reviews from "./pages/Reviews";

const App = () => {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/birthday" element={<BirthdayApp />}/>
        <Route path="/tours" element={<ToursApp />}/>
        <Route path="/reviews" element={<Reviews />}/>
      </Routes>
    </BrowserRouter>
  )
}       

export default App