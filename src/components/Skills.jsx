import { motion } from 'framer-motion'
import { Atom, Code2, Brain, Globe, Wrench } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

function Skills() {
  const { skills } = portfolioData

  const skillCategories = [
    {
      title: "Quantum Computing",
      icon: Atom,
      color: "cyan",
      items: skills.quantum_computing
    },
    {
      title: "Programming",
      icon: Code2,
      color: "violet",
      items: skills.programming
    },
    {
      title: "AI & Machine Learning",
      icon: Brain,
      color: "violet",
      items: skills.ai_ml
    },
    {
      title: "Web Development",
      icon: Globe,
      color: "green",
      items: skills.web_development
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      color: "cyan",
      items: skills.tools
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      cyan: {
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30",
        text: "text-cyan-400",
        borderHover: "hover:border-cyan-400",
        bar: "bg-cyan-400"
      },
      violet: {
        bg: "bg-violet-500/10",
        border: "border-violet-500/30",
        text: "text-violet-400",
        borderHover: "hover:border-violet-400",
        bar: "bg-violet-400"
      },
      green: {
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        text: "text-green-400",
        borderHover: "hover:border-green-400",
        bar: "bg-green-400"
      }
    }
    return colors[color] || colors.cyan
  }

  const getProficiencyWidth = (level) => {
    const widths = {
      Expert: "w-[90%]",
      Advanced: "w-[75%]",
      Intermediate: "w-[55%]"
    }
    return widths[level] || "w-[40%]"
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
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl">
            Technologies I work with to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {skillCategories.map((category, categoryIndex) => {
            const colors = getColorClasses(category.color)
            
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className={`glass-card p-5 md:p-6 ${colors.borderHover} transition-colors`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                    <category.icon className={`w-4 h-4 md:w-5 md:h-5 ${colors.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.items.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className={`text-xs ${colors.text}`}>{skill.level}</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: getProficiencyWidth(skill.level) }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: skillIndex * 0.08 }}
                          className={`h-full ${colors.bar} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills