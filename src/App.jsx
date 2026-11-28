
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Product from './Pages/Product'
import Navbar from './Components/Navbar'
import Header from './Components/Header'
import Footer from './Components/Footer'
import './App.css'

function App() {
  

  return (
    <> 
<div className="d-flex flex-column min-vh-100">

        <Navbar />
        <div>
          <Header/>
        </div>
        <div className='flex-grow-1'>
              <Product/>
        </div>
         <div>
          <Footer/>
          </div>  
     
        

    </div>
    </>
  )
}

export default App
