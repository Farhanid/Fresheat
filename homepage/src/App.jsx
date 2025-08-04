import './App.css'
import About from './components/About'
import Chef from './components/Chef'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Menu from './components/Menu'
import One from './components/One'
import Slider from './slider/Slider'
import Latest from './latest/Latest'
import Testimonial from './testimonial/Testimonial'
import Offer from './Offer/Offer'
import Delete from './components/Delete'
import Word from './components/Word'
import Words from './components/Words'
import Navbaar from './components/Navbaar'
import Clients from './components/Clients'
import Pizzaa from './components/Pizzaa'




function App() {


  return (        
  <div className="overflow-hidden">

    <div className='w-full'>
        <div className='max-w-7xl mx-auto'>
          <Navbaar />
         </div>
    </div>
    <div className='w-full'>
         <div className='max-w-7xl mx-auto'>
           <Hero />
         </div>
    </div>
          <One />
          <About />
          <Menu />
          <Pizzaa />
          <Delete />
          <Word />
          <Offer />             
          <Chef />
          <Clients />          
          <Testimonial />
          <Words /> 
          <Latest />
          <Slider />
          <Footer /> 

</div>   
  )
}

export default App
