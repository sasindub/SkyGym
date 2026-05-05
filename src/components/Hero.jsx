import { motion } from 'framer-motion'
import heroBg from '../assets/skygym_hero.png'

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Sky Gym Interior" 
          className="w-full h-full object-cover opacity-50 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-5xl"
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-block px-6 py-2 border border-primary text-primary text-[10px] font-black tracking-[0.4em] uppercase mb-10 bg-primary/5"
          >
            Unstoppable Energy Since 2020
          </motion.span>
          
          <h1 className="text-6xl md:text-9xl font-black mb-10 leading-[0.85] tracking-tighter">
            ELEVATE <br />
            YOUR <span className="gradient-text">LIMITS.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-text-dim mb-14 max-w-2xl leading-relaxed font-medium">
            The most advanced fitness destination in Kurunegala. 
            Experience elite training, premium equipment, and a community dedicated to 
            absolute transformation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#packages" className="btn btn-primary">
              Explore Memberships
            </a>
            <a href="#about" className="btn btn-outline">
              Our Story
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-20 left-10 hidden lg:flex items-center gap-6 text-[10px] font-black tracking-[0.5em] text-text-dim rotate-90 origin-left opacity-30">
        <span className="w-16 h-[1px] bg-primary"></span>
        SCROLL TO DISCOVER
      </div>

      <div className="absolute bottom-20 right-10 hidden lg:block z-20">
         <div className="flex flex-col gap-10">
            <div className="text-right border-r-4 border-primary pr-6">
                <span className="text-5xl font-black block leading-none">100+</span>
                <span className="text-[10px] text-primary tracking-[0.3em] font-black uppercase">PREMIUM MACHINES</span>
            </div>
            <div className="text-right border-r-4 border-white/20 pr-6">
                <span className="text-5xl font-black block leading-none">500+</span>
                <span className="text-[10px] text-text-dim tracking-[0.3em] font-black uppercase">ACTIVE MEMBERS</span>
            </div>
         </div>
      </div>
    </section>
  )
}

export default Hero
