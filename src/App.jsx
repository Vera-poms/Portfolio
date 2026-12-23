import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Intro/>
      <Skills/>
      <Experience/>
      <Projects/>
      <Contact/>
    </>
  )
}

export default App
