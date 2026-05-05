import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'
import foodImg from '../assets/skygym_food.png'
import trainingImg from '../assets/skygym_training.png'
import dumbbellsImg from '../assets/skygym_dumbbells.png'

const posts = [
  {
    image: foodImg,
    category: 'Nutrition',
    date: 'May 10, 2026',
    author: 'Madawa Egodawattha',
    title: 'Top 5 Pre-Workout Meals for Maximum Energy',
    desc: 'Fuelling your body correctly before a workout can make or break your performance. Discover the best nutrient ratios for peak energy.'
  },
  {
    image: trainingImg,
    category: 'Training',
    date: 'May 08, 2026',
    author: 'Sky Gym Elite',
    title: 'Why Consistency Trumps Intensity Every Time',
    desc: 'The secret to long-term body transformation isn’t how hard you train once, but how often you show up. Learn how to build a lasting habit.'
  },
  {
    image: dumbbellsImg,
    category: 'Gear',
    date: 'May 05, 2026',
    author: 'Fitness Tech',
    title: 'The Science of Hypertrophy: Building Real Muscle',
    desc: 'Understanding the biological mechanics of muscle growth can help you train smarter, not just harder. A deep dive into progressive overload.'
  }
]

const Blog = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container">
        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Fitness Insights
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-8"
          >
            SKY <span className="gradient-text">INSIGHTS.</span>
          </motion.h1>
          <p className="text-text-dim max-w-2xl text-lg">
            Expert advice, nutritional tips, and workout science from the leaders 
            of the fitness movement in Kurunegala.
          </p>
        </header>

        <div className="space-y-20">
          {posts.map((post, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group"
            >
              <div className={`overflow-hidden rounded-3xl aspect-video glass border border-white/5 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6 text-xs font-bold tracking-widest text-primary uppercase">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                  <div className="flex items-center gap-2 text-text-dim">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-black leading-tight group-hover:text-primary transition-colors cursor-pointer">
                  {post.title}
                </h2>

                <p className="text-text-dim leading-relaxed">
                  {post.desc}
                </p>

                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-primary" />
                    <span>{post.author}</span>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-xs hover:gap-4 transition-all">
                  Read Full Article <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-32 p-12 glass border border-primary/20 rounded-3xl text-center">
            <h3 className="text-2xl font-black mb-4">JOIN OUR NEWSLETTER</h3>
            <p className="text-text-dim mb-8">Get the latest fitness tips delivered straight to your inbox.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                <input type="email" className="bg-bg border border-white/10 p-4 rounded-xl flex-1 outline-none text-white focus:border-primary transition-colors" placeholder="your@email.com" />
                <button className="btn btn-primary px-8">Subscribe</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Blog
