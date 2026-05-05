import { motion } from 'framer-motion'
import heroImg from '../assets/skygym_hero.png'
import trainingImg from '../assets/skygym_training.png'
import dumbbellsImg from '../assets/skygym_dumbbells.png'
import foodImg from '../assets/skygym_food.png'

const images = [
  { url: heroImg, title: 'Main Floor', category: 'Interior' },
  { url: trainingImg, title: 'Power Training', category: 'Training' },
  { url: dumbbellsImg, title: 'Elite Equipment', category: 'Gear' },
  { url: foodImg, title: 'Nutrition Support', category: 'Diet' },
  // Duplicate for grid density
  { url: trainingImg, title: 'Body Transformation', category: 'Training' },
  { url: heroImg, title: 'Cardio Zone', category: 'Interior' },
]

const Gallery = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container">
        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Visual Experience
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-8"
          >
            THE <span className="gradient-text">SKY GALLERY.</span>
          </motion.h1>
          <p className="text-text-dim max-w-2xl text-lg">
            A glimpse into the most advanced training facility in Kurunegala. 
            Where discipline meets design.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative group aspect-[4/5] overflow-hidden rounded-2xl glass border border-white/5"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-primary font-bold text-[10px] tracking-widest uppercase mb-2">{img.category}</span>
                <h3 className="text-2xl font-black text-white leading-none">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
            <h2 className="text-3xl font-black mb-8">WANT TO SEE IT IN PERSON?</h2>
            <a href="/#contact" className="btn btn-primary px-12 py-5">Book a Free Visit</a>
        </div>
      </div>
    </div>
  )
}

export default Gallery
