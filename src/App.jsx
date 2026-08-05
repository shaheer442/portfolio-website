import Nav from './components/Nav';
import Hero from './components/Hero';
import Background from './components/Background';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Background />
        <Projects />
        <Skills />
        <Experience />
        <Testimonials />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;