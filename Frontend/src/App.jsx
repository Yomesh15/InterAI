import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import Home from './pages/Home'
import Interview from './pages/Interview'
import Services from './pages/Services'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Contact from './pages/Contact'
import About from './pages/About'
import LearnMore from './pages/LearnMore'

const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Home />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/learn-more" element={<LearnMore />} />
      </Routes>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover={true}
        draggable={true}
        theme="dark"
        toastStyle={{
          fontSize: "15px",
          padding: "14px 18px",
          borderRadius: "12px",
          minHeight: "55px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)"
        }}
      />

    </BrowserRouter>
  )
}

export default App