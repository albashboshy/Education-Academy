
import './App.css'
import Header from './components/header'
import Courses from './components/main/courses'
import Home from './components/main/home'
import Photo from './components/photo'
import Rating from './components/main/rating'
import Login from "./components/main/login"
import Contact from "./components/main/contact" 
import Price from "./components/main/price"
import Counter from "./components/main/counter"
import Footer from './components/footer'

function App() {


  return (
    <>
    
      <Header />
      <Home />
      <Photo />
     <Courses />
     <Rating />
     <Login />
     <Contact />
     <Price  />
     <Counter />
     <Footer />
    </>
  )
}

export default App
