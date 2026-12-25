import Aboutme from "./Components/Aboutme";
import ScrollToTop from "./Components/buttonScroll";
import Contact from "./Components/Contact";
import Footer from "./Components/footer";
import Header from "./Components/Header";
import Hero from "./Components/Navbar";
import Projects from "./Components/Projects";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Projects />
      <Aboutme />
      <Contact />
      <ScrollToTop />
      <Footer />
    </>
  );
}

export default App;
