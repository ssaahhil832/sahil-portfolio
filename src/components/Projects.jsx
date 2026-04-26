import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ExternalLink, Cpu, Bot, Eye } from 'lucide-react'
import { GithubIcon } from './Icons'
import { portfolioData } from '../data/portfolioData'

function Projects() {
  const { projects } = portfolioData

  const getProjectIcon = (title) => {
    if (title?.includes("Quantum")) return Cpu
    if (title?.includes("Chatbot")) return Bot
    return Eye
  }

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
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl">
            Real-world applications solving actual problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => {
            const Icon = getProjectIcon(project.title)
            const projectId = index + 1
            
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-5 md:p-6 hover:border-cyan-400 transition-all group flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
                  </div>
                  <span className="text-xs text-cyan-400 font-medium">{project.period}</span>
                </div>

                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                  {project.impact}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech_stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs rounded-md bg-zinc-800 text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-3 mt-auto border-t border-zinc-800">
                  <Link
                    to={`/projects/${projectId}`}
                    className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-cyan-400 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    Details
                  </Link>
                  <span className="flex items-center gap-1.5 text-sm text-zinc-500">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </span>
                </div>

                <div className="pt-3 mt-3 border-t border-zinc-800">
                  <p className="text-xs text-green-400">
                    ✓ {project.outcome}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects