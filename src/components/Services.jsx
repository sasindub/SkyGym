import { motion } from 'framer-motion'
import { Dumbbell, HeartPulse, Scale, Trophy, Users, Utensils } from 'lucide-react'

const services = [
  {
    icon: <Dumbbell />,
    title: 'Strength Training',
    desc: 'Elite weightlifting area with Olympic-grade equipment and free weights.'
  },
  {
    icon: <HeartPulse />,
    title: 'Cardio Elite',
    desc: 'Advanced treadmills, ellipticals, and bikes with smart tracking features.'
  },
  {
    icon: <Scale />,
    title: 'Weight Loss',
    desc: 'Scientifically backed programs designed for efficient fat burning and toning.'
  },
  {
    icon: <Utensils />,
    title: 'Meal Planning',
    desc: 'Personalized nutritional guides to complement your training intensity.'
  },
  {
    icon: <Users />,
    title: 'Personal Coaching',
    desc: 'One-on-one sessions with our lead coach Madawa Egodawattha.'
  },
  {
    icon: <Trophy />,
    title: 'Functional training',
    desc: 'Modern turf area for agility, explosive power, and athletic performance.'
  }
]

const Services = () => {
  return (
    <section id="services" className="py-40 relative overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between mb-32 gap-12">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6 block"
            >
              Excellence in Motion
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-7xl font-black leading-none"
            >
              PREMIUM SERVICES <br />
              <span className="gradient-text">FOR THE UNSTOPPABLE.</span>
            </motion.h2>
          </div>
          <p className="text-text-dim max-w-sm text-lg leading-relaxed font-medium">
            We offer a comprehensive range of fitness services designed to meet every physical challenge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="p-12 border border-white/5 bg-surface/30 hover:bg-surface/60 transition-all duration-500 group rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/10 transition-colors"></div>
              
              <div className="w-16 h-16 bg-bg rounded-2xl flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl shadow-primary/5 group-hover:shadow-primary/20 group-hover:-translate-y-2">
                {service.icon}
              </div>
              <h3 className="text-2xl font-black mb-6 group-hover:text-primary transition-colors tracking-tight">{service.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed font-medium">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
