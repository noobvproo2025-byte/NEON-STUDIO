/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="relative min-h-screen bg-dark-bg text-white overflow-x-hidden selection:bg-neon-yellow selection:text-black">
      <Background />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </div>
      
      <Footer />
    </main>
  );
}
