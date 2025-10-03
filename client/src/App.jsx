import { useState } from 'react'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import './App.css'
import Dashboard from './Pages/Dashboard/Dashboard.jsx'
import Login from './Pages/Login/Login.jsx'
import AllAnime from './Pages/AllAnime/AllAnime.jsx'
import Register from './Pages/Register/Register.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Error from './Pages/Error/Error.jsx'
import Footer from './Pages/Footer/Footer.jsx'
import Logout from './Pages/Logout/Logout.jsx'
import AnimeDetail from './Pages/AnimeDetail/AnimeDetail.jsx'
import About from './Pages/About/About.jsx'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/allanime' element={<AllAnime/>}/>
      <Route path='*' element={<Error/>}/>
      <Route path='/logout' element={<Logout/>}/>
      <Route path='/anime/:id' element={<AnimeDetail/>}/>
      <Route path='/about' element={<About/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
