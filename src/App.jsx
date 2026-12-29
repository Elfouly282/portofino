import Aboutme from "./Components/Aboutme";
import ScrollToTop from "./Components/buttonScroll";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import Footer from "./Components/footer";
import Header from "./Components/Header";
import Hero from "./Components/Navbar";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Aboutme />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <ScrollToTop />
      <Footer />
    </>
  );
}

export default App;
