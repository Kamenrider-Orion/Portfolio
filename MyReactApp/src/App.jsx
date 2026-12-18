import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./Pages/home.jsx";
import Portfolio from "./Pages/portfolio.jsx";
import Navbar from "./Navbar.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
