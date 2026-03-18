import { motion } from 'motion/react';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="py-12 px-6 border-t border-white/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.4)] bg-black flex items-center justify-center shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/pw/AP1GczMWLtI5jEW70cnKIXF8lzq1emq_CckmXOpVsN_Vdv8Ez6OTy6i9lGg7nVKAXU_m7BUVMF2mcSoFg_IE8eUk-3hg0a6EtjZqksYG5TyRE6dFiClR45Q=s0" 
              alt="Logo" 
              className="w-full h-full object-cover scale-[1.25]" 
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-sans font-light text-xs tracking-[0.2em] uppercase text-white/90">
            NeonPixel<span className="text-neon-yellow font-medium">Studio</span>
          </span>
        </div>

        <div className="text-sm text-white/40 font-light">
          &copy; {new Date().getFullYear()} NeonPixelStudio. All rights reserved.
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-white/60 hover:text-neon-yellow transition-colors">Privacy</a>
          <a href="#" className="text-sm text-white/60 hover:text-neon-yellow transition-colors">Terms</a>
          <a href="https://instagram.com/neon_pixel_studio" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-neon-yellow transition-colors">Instagram</a>
        </div>

      </div>
    </motion.footer>
  );
}
