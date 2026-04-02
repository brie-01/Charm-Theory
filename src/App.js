import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Addjewellery from './components/Addjewellery';
import Getjewellery from './components/Getjewellery';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Mpesapayment from './components/Mpesapayment';
import Carousel from './components/Carousel';
import Navbar from './components/Navbar';


function App() {
  return (
    <Router>

     {/* collapsed the entire navbar into a component */}
      <Navbar/>
 
    
    {/* CAROUSEL */}
      <Carousel/>

     <header>
      <div>
        <Link to="#" className='title'>CharmTheory</Link>
        
        </div> 
   
      {/*links*/}
      <nav className='m-2'>
        <Link to="/signup"className='btn btn-outline-dark ms-2'>Signup</Link>
        <Link to="/signin"className='btn btn-outline-dark ms-2'>Signin</Link>
        <Link to="/addjewellery"className='btn btn-outline-dark ms-2'>Add Jewellery</Link>
        <Link to="/"className='btn btn-outline-dark ms-2'>Get Jewellery</Link>
        
      </nav>
      </header>



      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addjewellery' element={<Addjewellery/>}/>
        <Route path='/' element={<Getjewellery/>}/>
        <Route path='/makepayment' element={<Mpesapayment/>}/>

       
      </Routes>
      <footer className='emo-footer'>
        <div className='footer-container'>
          <div className='footer-col'>
          <h4>About Us</h4>
          <p>
            <b>At Charm Theory we are committed to serve our customers with the best of products in the Market. As you know there's Elegance in every detail </b>
          </p>
        
        </div>

        <div className='footer-col'>
          <h4>Contact Us</h4>
          <p>Email:
            charmtheory@gamil.com
          </p>
          <p>Whatsapp Contact:
            0792271045
          </p>
          <p></p>
        </div> 
         </div>
         <hr />
        <p className='emo-copy'>
         © Charm Theory 2026 
        </p>
        </footer>
    
    </Router>
  );
}

export default App;
