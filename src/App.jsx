import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

export default function App() {
    return (
      <div className="app-container">
        <Navbar />
        <main>
          {/* Each page (Home, About, etc.) will appear here 
        <Outlet /> */}
        </main>
        <Footer />
      </div>
    )
  
}


