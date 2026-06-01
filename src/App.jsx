
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'

import Oplata from './pages/Oplata'
import Yetkazish from './pages/Yetkazish'
import Kontaktlar from './pages/Kontaktlar'
import Bizhaqimizda from './pages/Bizhaqimizda'
import Aksiyalar from './pages/Aksiyalar'
import Magazin from './pages/Magazin'
import Admin from './component/Admin/Adminpanel'
function App() {


  return (
    <>
      <Routes>
       
        <Route path='/' element={<Home/>}/>
        <Route path="/oplata" element={<Oplata/>}/>
        <Route path="/yetkazibberish" element={<Yetkazish/>}/>
        <Route path="/kontaktlar" element={<Kontaktlar/>}/>
        <Route path="/biz-haqimizda" element={<Bizhaqimizda/>}/>
        {/* <Route path="/aksiyalar" element={<Aksiyalar/>}/> */}
        <Route path='/magazin'  element={<Magazin/>}/>
        
        <Route  path='/admin' element={<Admin/>}/>
      </Routes>



 
    </>
  )
}

export default App
