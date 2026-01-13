import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-darker text-gray-100 selection:bg-primary selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
};

export default App;
