import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/courses" element={<h1>courses</h1>} />
          <Route path="/contactus" element={<h1>contact us</h1>} />
          <Route path="/aboutus" element={<h1>about us</h1>} />
        </Route>
        <Route path="/login" element={<h1>login</h1>} />
        <Route path="/signup" element={<h1>signup</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App