import Topbar from './components/Topbar';
import Hero from './components/Hero';
import About from './components/About';
import Gaze from './components/Gaze';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ReactLab from './components/ReactLab';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Topbar />
      <main id="main">
        <Hero />
        <About />
        <Gaze />
        <Projects />
        <Skills />
        <ReactLab />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;