import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';

export default function Background() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for mouse movement
  const springConfig = { damping: 25, stiffness: 50 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position between -1 and 1
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0f1115]">
      {/* Dynamic Color Shifting Sky Background */}
      <motion.div
        animate={{
          background: [
            "radial-gradient(circle at 30% 30%, #1e293b 0%, #0f1115 100%)",
            "radial-gradient(circle at 70% 60%, #334155 0%, #0f1115 100%)",
            "radial-gradient(circle at 40% 80%, #1a1a1a 0%, #0f1115 100%)",
            "radial-gradient(circle at 30% 30%, #1e293b 0%, #0f1115 100%)"
          ]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 opacity-80"
      />

      {/* Blurred Geometric Shapes */}
      <motion.div
        style={{ 
          x: useTransform(springX, [-1, 1], [-40, 40]), 
          y: useTransform(springY, [-1, 1], [-40, 40]) 
        }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-slate-700/20 blur-[120px] mix-blend-screen"
        animate={{
          scale: [1, 1.2, 0.9, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        style={{ 
          x: useTransform(springX, [-1, 1], [40, -40]), 
          y: useTransform(springY, [-1, 1], [40, -40]) 
        }}
        className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-slate-500/10 blur-[150px] mix-blend-screen"
        animate={{
          scale: [1, 0.8, 1.1, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ 
          x: useTransform(springX, [-1, 1], [-20, 20]), 
          y: useTransform(springY, [-1, 1], [20, -20]) 
        }}
        className="absolute top-[40%] left-[30%] w-[50vw] h-[50vw] rounded-full bg-gray-600/15 blur-[130px] mix-blend-screen"
        animate={{
          scale: [0.9, 1.1, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle hints of silver */}
      <motion.div
        style={{ x: useTransform(springX, [-1, 1], [-60, 60]) }}
        className="absolute top-[20%] left-[-20%] w-[140%] h-[15%] bg-gradient-to-r from-transparent via-slate-300/5 to-transparent blur-[40px] transform -rotate-12"
        animate={{
          y: [0, 30, -10, 0],
          opacity: [0.05, 0.2, 0.05],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        style={{ x: useTransform(springX, [-1, 1], [60, -60]) }}
        className="absolute bottom-[30%] left-[-20%] w-[140%] h-[20%] bg-gradient-to-r from-transparent via-slate-400/5 to-transparent blur-[50px] transform -rotate-6"
        animate={{
          y: [0, -40, 20, 0],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle Vignette Effect for Focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#000_100%)] opacity-40 mix-blend-multiply pointer-events-none" />

      {/* Grain texture for depth */}
      <div 
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
