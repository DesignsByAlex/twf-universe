import Navbar from "./sections/Navbar/Navbar"
import Hero from "./sections/Hero/Hero"
import About from "./sections/About/About"
import Brands from "./sections/Brands/Brands"
import Championships from "./sections/Championships/Championships"
import Schedule from "./sections/Schedule/Schedule"
import Book from "./sections/Book/Book"
import FinalCTA from "./sections/FinalCTA/FinalCTA"
import Footer from "./sections/Footer/Footer"

import SectionDivider from "./components/ui/SectionDivider"

function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <SectionDivider />

      <About />
      <SectionDivider />

      <Brands />
      <SectionDivider />

      <Championships />
      <SectionDivider />

      <Schedule />
      <SectionDivider />

      <Book />
      <SectionDivider />

      <FinalCTA />

      <Footer />
    </>
  )
}

export default App