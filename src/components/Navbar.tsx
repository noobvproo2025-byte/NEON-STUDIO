import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6"
    >
      <div className="max-w-7xl mx-auto glass-panel rounded-full px-6 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-14 h-14 rounded-full overflow-hidden border border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.4)] group-hover:scale-105 group-hover:border-white/70 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] transition-all duration-300 bg-black flex items-center justify-center shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/pw/AP1GczMWLtI5jEW70cnKIXF8lzq1emq_CckmXOpVsN_Vdv8Ez6OTy6i9lGg7nVKAXU_m7BUVMF2mcSoFg_IE8eUk-3hg0a6EtjZqksYG5TyRE6dFiClR45Q=s0" 
              alt="Logo" 
              className="w-full h-full object-cover scale-[1.25]" 
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-sans font-light text-sm tracking-[0.2em] uppercase text-white/90">
            NeonPixel<span className="text-neon-yellow font-medium">Studio</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-neon-yellow transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-neon-yellow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a 
            href="#contact"
            className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-neon-yellow hover:text-black hover:border-neon-yellow transition-all duration-300 glow-hover"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white/80 hover:text-neon-yellow transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-6 right-6 mt-2 glass-panel rounded-2xl p-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-neon-yellow transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
