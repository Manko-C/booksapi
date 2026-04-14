import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import Fooldal from './components/Fooldal'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
     <Router>
      <nav>
        <Link to = "/">Főoldal</Link>
      </nav>
     

     <Routes>
        <Route path='/' element ={<Fooldal/>}/>
     </Routes>
     </Router>
    </>
  )
}

export default App
