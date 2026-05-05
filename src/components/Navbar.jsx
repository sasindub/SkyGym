import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Phone, Globe } from 'lucide-react'
import logo from '../assets/skygym_logo.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (id) => {
    setIsOpen(false)
    if (location.pathname !== '/') {
      navigate('/#' + id)
    } else {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-[#050505]/90 backdrop-blur-xl py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4">
          <img src={logo} alt="Sky Gym Logo" className="h-12 w-12 object-contain" />
          <div className="hidden sm:block">
            <span className="text-2xl font-black tracking-tighter text-white block leading-none">SKY GYM</span>
            <span className="text-[10px] tracking-[0.4em] text-primary font-black uppercase">KURUNEGALA</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['about', 'packages', 'services', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors cursor-pointer"
            >
              {item}
            </button>
          ))}
          <Link to="/gallery" className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">Gallery</Link>
          <Link to="/blog" className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">Blog</Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://web.facebook.com/skygymsrilanka/" target="_blank" className="hover:text-primary transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="tel:+94711234567" className="btn btn-primary px-6 py-2 text-xs">Join Now</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-bg z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        {['about', 'packages', 'services', 'contact'].map((item) => (
          <button
            key={item}
            onClick={() => handleNavClick(item)}
            className="text-2xl font-black uppercase tracking-widest hover:text-primary"
          >
            {item}
          </button>
        ))}
        <Link to="/gallery" onClick={() => setIsOpen(false)} className="text-2xl font-black uppercase tracking-widest hover:text-primary">Gallery</Link>
        <Link to="/blog" onClick={() => setIsOpen(false)} className="text-2xl font-black uppercase tracking-widest hover:text-primary">Blog</Link>
        <a href="tel:+94711234567" className="btn btn-primary mt-4">Get Started</a>
      </div>
    </nav>
  )
}

export default Navbar
