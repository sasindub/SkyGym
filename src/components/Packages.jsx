import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const packages = [
  {
    name: 'Standard Gents',
    price: '4,000',
    period: 'Monthly',
    features: [
      'Full Gym Access',
      'Free Locker Usage',
      'Basic Workout Plan',
      'Cardio Section Access',
      'Standard Support'
    ],
    popular: false
  },
  {
    name: 'Elite Annual',
    price: '24,000',
    period: 'Yearly',
    features: [
      'Everything in Standard',
      'Save 50% Compared to Monthly',
      'Customized Meal Plan',
      'Bi-weekly Body Check',
      'Priority Trainer Support',
      'No Registration Fee'
    ],
    popular: true
  },
  {
    name: 'Standard Ladies',
    price: '3,000',
    period: 'Monthly',
    features: [
      'Full Gym Access',
      'Dedicated Ladies Section',
      'Yoga & Aerobics Support',
      'Locker Access',
      'Nutritional Guidance'
    ],
    popular: false
  }
]

const Packages = () => {
  return (
    <section id="packages" className="bg-bg-secondary py-40">
      <div className="container">
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6 block"
          >
            Membership Plans
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-8 leading-none"
          >
            CHOOSE YOUR <span className="gradient-text">POWER.</span>
          </motion.h2>
          <p className="text-text-dim max-w-xl mx-auto text-lg leading-relaxed">
            Transparent pricing with no hidden fees. All plans include a one-time 1,000/- registration fee except for the Annual plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-10 glass border-2 transition-all duration-500 hover:-translate-y-4 ${pkg.popular ? 'border-primary' : 'border-white/5 hover:border-primary/50'}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] font-black px-4 py-1 rounded-full tracking-widest uppercase">
                  Best Value
                </div>
              )}
              
              <h3 className="text-xl font-black mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl font-black text-white">Rs. {pkg.price}</span>
                <span className="text-text-dim text-sm">/{pkg.period}</span>
              </div>

              <div className="space-y-4 mb-10">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-text-dim">
                    <Check size={16} className="text-primary shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`btn w-full ${pkg.popular ? 'btn-primary' : 'btn-outline'}`}>
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages
