import About from './pages/About';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Resume from './pages/Resume';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const App = () => {
  return (
    <>
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main content */}
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
};

export default App;
