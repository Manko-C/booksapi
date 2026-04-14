import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import Fooldal from './components/Fooldal'
import Termek from './components/Termek'
import 'bootstrap/dist/css/bootstrap.min.css';
import UjAdat from './components/UjTermek'

function App() {
  return (
    <>
     <Router>
      <nav>
        <Link to = "/">Főoldal</Link>
        <Link to= "/new">Új adat felvétele</Link>
      </nav>
     

     <Routes>
        <Route path='/' element ={<Fooldal/>}/>
        <Route path='/:id' element={<Termek/>}/>
        <Route path='/new' element= {<UjAdat/>}/>
     </Routes>
     </Router>
    </>
  )
}

export default App
