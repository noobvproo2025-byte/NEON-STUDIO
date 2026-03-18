import { motion } from 'motion/react';
import { useState } from 'react';

const portfolioItems = [
  {
    id: 1,
    title: "Attractive Thumbnail",
    category: "Thumbnails",
    ratio: "aspect-video", // 16:9
    image: "https://lh3.googleusercontent.com/pw/AP1GczOec6aLKQQPBdacAhFOop9S4XxJ283Epo2rqL4LJI-JdFVQ8QKen0TuFeDU2gf_V2aZaF1_baqIqDpdV0u8hLBm7rjGajpNCNsKB7ElGmoTQlhAzuE=w1920-h1080"
  },
  {
    id: 2,
    title: "Esports Logo",
    category: "Logos",
    ratio: "aspect-square",
    image: "https://lh3.googleusercontent.com/pw/AP1GczPM--jHtrfAiY6mVf53TySvbD8jivFZPeotWt82uWhvrG2mRH5uga114Y334R3gx6WSZP7sj4NphE7-niV8Txzrx9WhBp2LQRsDiGzaw0XVwYbuSpE=w1080-h1080"
  },
  {
    id: 3,
    title: "Outfit Design",
    category: "3D Clothes Design",
    ratio: "aspect-[3/4]", // Poster
    image: "https://lh3.googleusercontent.com/pw/AP1GczP5bnBKh_-KwcACn-MkTnYeoiJfZa-OMuzwPmsNPWcu-BIQqr1TdFq8UAcRWO_6eMD-i1ROwVUrEARYDA_X1b0Pzq8fQ7ZQcxmQJghvIgUr7POiZI0=w1080-h1440"
  },
  {
    id: 4,
    title: "Brand Design",
    category: "Product Design",
    ratio: "aspect-[3/4]", // Poster
    image: "https://lh3.googleusercontent.com/pw/AP1GczPzyicXauvzwzElIS0DRNsGoDSqkFm5YjA51arZJotgCBsSBpRCbbDXPW2jEoPeIHiYak8tdEbqkj3tg9FrYJfcf0mhovxM5WVNW_O_lZ6zSlcjaW8=w1080-h1440"
  },
  {
    id: 5,
    title: "Attractive Thumbnail",
    category: "Thumbnails",
    ratio: "aspect-video",
    image: "https://lh3.googleusercontent.com/pw/AP1GczOrzk_XHmnOzex4i8y7eJ_r6wrYg5kBtwKaFa3CxosDAU8bOucUldCt55wpUDB5kmu-CYQ8kkw6dR34gpTBtRGkrcA4tXLU2SlWMxmHBJ9f_YwS47w=w1920-h1080"
  },
  {
    id: 6,
    title: "Custom Logo",
    category: "Logos",
    ratio: "aspect-square",
    image: "https://lh3.googleusercontent.com/pw/AP1GczPuQdfotd49NvEW7e4Smwc8ctEqUiHLsH4a4dwRdZJChL-b8Bpn_Tsr37LZrCFxHArY-w3Cb0yxesnE6akOawJJHfuY__d5GT0IXd86n0P7k0-KZpQ=w1080-h1080"
  }
];

const categories = ["All", "Thumbnails", "Logos", "3D Clothes Design", "Product Design"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Selected <span className="text-neon-yellow">Works</span></h2>
            <p className="text-white/60 max-w-xl font-light">
              A curated collection of our finest digital creations, spanning branding, 3D design, and product visualization.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-neon-yellow text-black shadow-[0_0_15px_rgba(255,215,0,0.4)]' 
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(0,auto)]"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              key={item.id}
              className={`group cursor-pointer glass-card glow-hover overflow-hidden ${item.ratio} ${
                item.ratio === 'aspect-video' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
              
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-yellow/50 rounded-[24px] transition-colors duration-500 z-20 shadow-[inset_0_0_0_rgba(255,215,0,0)] group-hover:shadow-[inset_0_0_20px_rgba(255,215,0,0.3)] pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-30">
                <p className="text-neon-yellow text-xs font-bold tracking-wider uppercase mb-1">{item.category}</p>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
