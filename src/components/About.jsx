import { motion } from 'framer-motion'
import { Target, Shield, Zap } from 'lucide-react'
import trainingImg from '../assets/skygym_training.png'

const About = () => {
  return (
    <section id="about" className="py-40">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img src={trainingImg} alt="Training at Sky Gym" className="w-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square bg-primary/20 rounded-2xl -z-10 blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-primary/10 rounded-full -z-20"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6 block">Our Philosophy</span>
            <h2 className="text-5xl md:text-6xl font-black mb-10 leading-none">
              MORE THAN JUST A <br />
              <span className="gradient-text">WORKOUT SPACE.</span>
            </h2>
            <p className="text-text-dim mb-12 text-xl leading-relaxed font-medium">
              Located in the heart of Kurunegala, Sky Gym is built on the foundation of 
              perseverance and progress. We provide a state-of-the-art environment 
              where every rep brings you closer to your ultimate self.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="flex flex-col gap-6">
                <div className="w-14 h-14 glass flex items-center justify-center text-primary">
                  <Target size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-black mb-2 tracking-widest uppercase">PRECISION</h4>
                  <p className="text-xs text-text-dim leading-relaxed">Tailored programs for your specific body goals.</p>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="w-14 h-14 glass flex items-center justify-center text-primary">
                  <Shield size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-black mb-2 tracking-widest uppercase">PREMIUM</h4>
                  <p className="text-xs text-text-dim leading-relaxed">Elite equipment from world-class fitness brands.</p>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="w-14 h-14 glass flex items-center justify-center text-primary">
                  <Zap size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-black mb-2 tracking-widest uppercase">POWER</h4>
                  <p className="text-xs text-text-dim leading-relaxed">High-intensity environment to fuel your fire.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
