import { BrowserRouter, Routes, Route } from "react-router-dom"
import 'animate.css';
import Home from "./pages/Home"
import BirthdayApp from "./pages/BirthdayApp";

const App = () => {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="birthday" element={<BirthdayApp />}/>
      </Routes>
    </BrowserRouter>
  )
}       

export default App