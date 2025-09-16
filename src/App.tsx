import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Therapist from './components/Therapist';
import Videos from './components/Videos';
import Benefits from './components/Benefits';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Therapist />
        <Videos />
        <Services />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;