import React from 'react';
import Header from './component/Header';
import Home from './component/Home';
import Services from './component/Services';
import About from './component/About';
import Contact from './component/Contact';
import Footer from './component/Footer';

function App() {
  return (
    <div className="antialiased font-sans">
      <Header />
      <main>
        <Home /> 
        <About /> 
        <Services />
        <Contact />
        <Footer />
        
      </main>
    </div>
  );
}

export default App;