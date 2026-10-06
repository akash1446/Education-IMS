
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Education from "./pages/Education";
import Courses from "./pages/Courses";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/education" element={<Education />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/cart" element={<Cart />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;

