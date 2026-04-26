import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Cpu, Bot, Eye } from 'lucide-react'
import { GithubIcon } from '../components/Icons'
import { portfolioData } from '../data/portfolioData'

function ProjectDetails() {
  const { id } = useParams()
  const { projects } = portfolioData

  const projectIndex = parseInt(id) - 1
  const project = projects[projectIndex]

  const getProjectIcon = (title) => {
    if (title?.includes("Quantum")) return Cpu
    if (title?.includes("Chatbot")) return Bot
    return Eye
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-[#00D4FF] hover:underline">
            ← Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  const Icon = getProjectIcon(project.title)

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link 
            to="/projects" 
            className="inline-flex items-center gap-2 text-[#A0A0B0] hover:text-[#00D4FF] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <div className="glass-card p-8">
            <div className="w-16 h-16 rounded-xl bg-[#00D4FF]/10 flex items-center justify-center mb-6">
              <Icon className="w-8 h-8 text-[#00D4FF]" />
            </div>

            <span className="text-sm text-[#00D4FF] font-medium">{project.period}</span>
            
            <h1 className="text-4xl font-bold mt-2 mb-4">{project.title}</h1>
            
            <p className="text-xl text-[#A0A0B0] mb-8">{project.impact}</p>

            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-[#00D4FF]/10 text-[#00D4FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.problem && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-3">Problem</h2>
                <p className="text-[#A0A0B0]">{project.problem}</p>
              </div>
            )}

            {project.solution && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-3">Solution</h2>
                <p className="text-[#A0A0B0]">{project.solution}</p>
              </div>
            )}

            <div className="flex gap-4 pt-8 border-t border-[#2A2A35]">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00D4FF] text-[#0A0A0F] rounded-lg font-semibold hover:glow-cyan transition-all"
              >
                <Github className="w-5 h-5" />
                View Code
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 glass-card rounded-lg font-semibold hover:border-[#00D4FF] transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-[#2A2A35]">
              <p className="text-[#22C55E] font-medium">✓ {project.outcome}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProjectDetails