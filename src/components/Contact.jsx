import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="py-40 bg-bg">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-6 block">Get In Touch</span>
            <h2 className="text-6xl md:text-7xl font-black mb-12 leading-none">
              READY TO JOIN <br />
              <span className="gradient-text">THE REVOLUTION?</span>
            </h2>

            <div className="space-y-10">
              <div className="flex gap-8 items-start">
                <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-lg">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-2 text-white">Location</h4>
                  <p className="text-text-dim text-lg leading-snug">3rd Floor, New Jayawansa Building, Dambulla Road, Kurunegala.</p>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-lg">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-2 text-white">Phone</h4>
                  <p className="text-text-dim text-lg leading-snug">+94 71 123 4567 / +94 37 987 6543</p>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-2 text-white">Opening Hours</h4>
                  <div className="space-y-1">
                    <p className="text-text-dim text-lg leading-snug">Weekdays: 6:00 AM - 10:00 PM</p>
                    <p className="text-text-dim text-lg leading-snug">Weekends: 7:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-12 border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            
            <form className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-dim ml-1">Full Name</label>
                  <input type="text" className="w-full bg-surface/50 border border-white/10 p-5 rounded-xl focus:border-primary focus:bg-surface outline-none text-white transition-all duration-300" placeholder="John Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-dim ml-1">Email Address</label>
                  <input type="email" className="w-full bg-surface/50 border border-white/10 p-5 rounded-xl focus:border-primary focus:bg-surface outline-none text-white transition-all duration-300" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-dim ml-1">Your Message</label>
                <textarea rows="5" className="w-full bg-surface/50 border border-white/10 p-5 rounded-xl focus:border-primary focus:bg-surface outline-none text-white transition-all duration-300 resize-none" placeholder="Tell us about your fitness goals..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full py-6 text-base">Send Message</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
