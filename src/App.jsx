import './App.css'
import Header from "./components/Header"
import Footer from "./components/Footer"
import { Route, Router, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Password from './Pages/Password'
import BuyNow from './Pages/BuyNow'
import Preview  from './Pages/Preview'




function App() {
  
 

  return (
    
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/login' element={<Login/>} /> 
      <Route path='/register' element={<Register/>} /> 
      <Route path='/password' element={<Password/>}/> 
      <Route path='/buyNow' element={<BuyNow/>} />  
      <Route path='/preview' element={<Preview/>}/>
    </Routes>
    <Footer/>
    
      
    </>
  )
}

export default App
