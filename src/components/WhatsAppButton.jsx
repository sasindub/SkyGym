import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/94711234567?text=Hi%20Sky%20Gym!%20I'm%20interested%20in%20joining.%20Can%20you%20provide%20more%20details?"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-10 left-10 z-[90] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={30} fill="white" />
      <span className="absolute left-16 bg-white text-black text-[10px] font-bold px-3 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat with us
      </span>
    </a>
  )
}

export default WhatsAppButton
