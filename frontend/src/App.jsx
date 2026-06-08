import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menus from './pages/Menus'
import MenuPage from './pages/MenuPage.jsx'
import Dishes from './pages/Dishes'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/menus" element={<Menus />} />
                        <Route path="/menus/:id" element={<MenuPage />} />
                        <Route path="/dishes" element={<Dishes />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App
