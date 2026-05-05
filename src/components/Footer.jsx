import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import logo from '../assets/skygym_logo.png'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-bg py-20 border-t border-white/5 relative overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="Sky Gym Logo" className="h-10 w-10 object-contain" />
              <span className="text-xl font-black tracking-tighter text-white block leading-none">SKY GYM</span>
            </Link>
            <p className="text-text-dim text-sm max-w-xs leading-relaxed">
              The premier fitness destination in Sri Lanka. Committed to excellence, 
              transformation, and building a stronger community since 2020.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass flex items-center justify-center text-white hover:text-primary transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 glass flex items-center justify-center text-white hover:text-primary transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 glass flex items-center justify-center text-white hover:text-primary transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Services', 'Packages', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-text-dim text-sm hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-white">Pages</h4>
            <ul className="space-y-4">
              <li><Link to="/gallery" className="text-text-dim text-sm hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="text-text-dim text-sm hover:text-primary transition-colors">Fitness Blog</Link></li>
              <li><Link to="/" className="text-text-dim text-sm hover:text-primary transition-colors">Home Page</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-white">Newsletter</h4>
            <p className="text-text-dim text-sm mb-6">Stay updated with latest fitness tips and offers.</p>
            <div className="flex gap-2">
              <input type="email" className="bg-surface border border-white/5 p-3 rounded-lg flex-1 outline-none text-xs focus:border-primary transition-colors" placeholder="Email Address" />
              <button className="btn btn-primary px-4 py-3"><ArrowUp size={16} className="rotate-90" /></button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/5 gap-6">
          <p className="text-[10px] text-text-dim font-bold tracking-widest uppercase">
            © 2026 SKY GYM SRI LANKA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] text-text-dim font-bold tracking-widest uppercase hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] text-text-dim font-bold tracking-widest uppercase hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      <button 
        onClick={scrollToTop}
        className="absolute bottom-10 right-10 w-12 h-12 bg-primary flex items-center justify-center text-white rounded-full shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
      >
        <ArrowUp size={24} className="group-hover:animate-bounce" />
      </button>
    </footer>
  )
}

export default Footer
