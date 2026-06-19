import './index.css';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import About       from './components/About';
import Skills      from './components/Skills';
import Experience  from './components/Experience';
import Projects    from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact     from './components/Contact';
import Footer      from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
