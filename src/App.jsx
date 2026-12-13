
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
// import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
   <main className="pt-[80px]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        {/* <Route path="/education" element={<Education />} /> */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
