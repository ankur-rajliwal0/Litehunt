import { Route, Routes } from "react-router-dom"
import Contact from "./Pages/Contact"
import Home from "./Pages/Home"
import Services from "./Pages/Services"
import WhyChoose from "./Pages/WhyChoose"
import Pricing from "./Pages/Pricing"
import Projects from "./Pages/Projects"
import Layout from "./Layout/Layout"
import OurMission from "./Pages/OurMission"
import NotFound from "./Pages/NotFound"






function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>


          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/whyChoose" element={<WhyChoose />} />
          <Route path="/our-mission" element={<OurMission />} />
          <Route path="/about" element={<WhyChoose />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/portfolio" element={<Projects />} />
        </Route>
      </Routes>






    </>
  )
}

export default App
