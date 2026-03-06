import Hero from "./components/Hero"
import Mission from "./components/Mission"
import Navbar from "./components/Navbar"
import Features from "./components/Features"
import Footer from "./components/footer"
const App = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Navbar/>
      <Hero/>
      <Mission/>
      <Features/>
      <Footer/>
    </div>
  )
}

export default App