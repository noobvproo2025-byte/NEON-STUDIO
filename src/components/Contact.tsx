import { motion } from 'motion/react';
import { Instagram, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  const contactLinks = [
    {
      icon: <Instagram className="w-6 h-6" />,
      label: "Instagram",
      value: "neon_pixel_studio",
      href: "https://instagram.com/neon_pixel_studio"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+91 94301 14091",
      href: "tel:+919430114091"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "neonpixelstudio2025@gmail.com",
      href: "mailto:neonpixelstudio2025@gmail.com"
    }
  ];

  return (
    <section id="contact" className="py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card !rounded-[40px] p-12 md:p-20 relative border-neon-yellow/30 glow-hover hover:scale-[1.02]"
        >
          {/* Background glow inside the card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[50%] bg-neon-yellow/20 blur-[100px] rounded-full pointer-events-none" />

          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Let's Create Something <span className="text-neon-yellow">Extraordinary</span>
          </h2>
          
          <p className="text-lg text-white/60 mb-16 max-w-2xl mx-auto font-light">
            Ready to elevate your brand's digital presence? We're currently accepting new projects and collaborations. Reach out to us through any of the channels below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col items-center p-8 glass-card glow-hover hover:bg-neon-yellow/10"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white/70 group-hover:text-neon-yellow group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(255,215,0,0)] group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                  {link.icon}
                </div>
                <span className="text-sm text-white/40 uppercase tracking-wider font-semibold mb-2">{link.label}</span>
                <span className="text-base font-medium text-white group-hover:text-neon-yellow transition-colors">{link.value}</span>
              </motion.a>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 inline-flex items-center justify-center"
          >
            <a 
              href="mailto:neonpixelstudio2025@gmail.com"
              className="group relative px-10 py-5 bg-neon-yellow text-black font-bold rounded-full overflow-hidden flex items-center gap-3 transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,215,0,0.4)]"
            >
              <span className="relative z-10 text-lg">Start a Project</span>
              <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
