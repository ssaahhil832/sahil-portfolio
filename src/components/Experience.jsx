import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

function Experience() {
  const { experience } = portfolioData

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl">
            Industry exposure that shaped my technical thinking.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-zinc-800"></div>
          
          <div className="space-y-8 md:space-y-12">
            {experience.map((role, index) => (
              <motion.div
                key={role.title + role.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="relative flex items-start gap-4 md:gap-8 pl-8 md:pl-0"
              >
                <div className="absolute left-4 md:left-1/2 w-2.5 h-2.5 bg-cyan-400 rounded-full -translate-x-1/2 mt-2"></div>
                
                <div className="md:w-[45%] md:ml-auto">
                  <div className="glass-card p-4 md:p-6 hover:border-cyan-400 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <h3 className="text-base md:text-lg font-semibold">{role.title}</h3>
                      {role.title.toLowerCase().includes("intern") && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/30">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <p className="text-cyan-400 font-medium text-sm mb-3">{role.company}</p>
                    
                    <p className="text-zinc-400 text-sm mb-3">{role.impact}</p>
                    
                    <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs text-zinc-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {role.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {role.location}
                      </span>
                    </div>

                    <ul className="space-y-1.5">
                      {role.responsibilities.slice(0, 3).map((resp, i) => (
                        <li key={i} className="text-xs text-zinc-500 flex items-start gap-2">
                          <span className="w-1 h-1 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0"></span>
                          {resp}
                        </li>
                      ))}
                    </ul>
 
                    <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-zinc-800">
                      {role.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs rounded-md bg-cyan-500/10 text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience