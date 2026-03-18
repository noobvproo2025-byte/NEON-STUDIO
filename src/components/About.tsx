import { motion } from 'motion/react';
import { Sparkles, Layers, Zap } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-neon-yellow" />,
      title: "Digital Visuals",
      description: "Crafting immersive, high-fidelity digital experiences that captivate and inspire."
    },
    {
      icon: <Layers className="w-6 h-6 text-neon-yellow" />,
      title: "Brand Identity",
      description: "Building cohesive, memorable brands that resonate with modern audiences."
    },
    {
      icon: <Zap className="w-6 h-6 text-neon-yellow" />,
      title: "Modern Design",
      description: "Leveraging the latest trends in UI/UX, 3D, and motion to stay ahead of the curve."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Text Content */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                We are <span className="text-neon-yellow">NeonPixelStudio</span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-light">
                A creative design agency specializing in digital visuals, branding, and modern design solutions. We blend aesthetics with functionality to create next-generation digital products. Our approach is rooted in minimalism, futuristic concepts, and premium user experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8 glow-hover group"
                >
                  <div className="w-12 h-12 rounded-full bg-neon-yellow/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Illustration / Image Split */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] glass-card border-neon-yellow/30 group glow-hover overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-neon-yellow/20 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-700 ease-out" />
            
            <div className="absolute inset-0 p-6">
              <div className="relative w-full h-full border border-white/10 rounded-2xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src="https://lh3.googleusercontent.com/pw/AP1GczM9KgQnvngSyA9rYOakm54Qw4u4Jlz3U-mbTAVWARJkoPR6XWYxYdAWa2ASG3vrK96VDhIdD8BU3WWGv_MX5FKYqfFtreJ4RXO_3CRg3g03NpFMcq0=s0" 
                  alt="About NeonPixelStudio" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
            
            {/* Decorative grid */}
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }}
            />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
