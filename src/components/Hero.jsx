import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { portfolioData } from '../data/portfolioData'

function Hero() {
  const { personal_info, branding, contact_links } = portfolioData

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="quantum-bg"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-8"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">Open to Work</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gradient">{branding.headlines[0]}</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-zinc-400 mb-4 font-medium">
            {branding.tagline}
          </p>

          <p className="text-base md:text-lg text-zinc-500 max-w-2xl mb-12 leading-relaxed">
            Computer Science undergraduate (9.1 CGPA) pushing the boundaries of quantum computing and AI. 
            Already deployed real quantum code to IBM's production infrastructure.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-cyan-400 text-zinc-950 rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all"
            >
              View Projects
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href={contact_links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 text-white rounded-lg font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all"
            >
              <GithubIcon className="w-5 h-5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <a
              href={contact_links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 text-white rounded-lg font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all"
            >
              <LinkedinIcon className="w-5 h-5" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex items-center justify-center gap-6 sm:gap-12 text-zinc-500"
          >
            <div className="flex flex-col items-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">3+</p>
              <p className="text-xs sm:text-sm">Years Coding</p>
            </div>
            <div className="w-px h-10 bg-zinc-800"></div>
            <div className="flex flex-col items-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">3</p>
              <p className="text-xs sm:text-sm">Projects</p>
            </div>
            <div className="w-px h-10 bg-zinc-800"></div>
            <div className="flex flex-col items-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">4</p>
              <p className="text-xs sm:text-sm">Certifications</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex justify-center"
          >
            <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-cyan-400 rounded-full"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero