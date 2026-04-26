import { motion } from 'framer-motion'
import { Target, Zap, Trophy, Rocket } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

function About() {
  const { about, branding } = portfolioData

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const weaknesses = [
    {
      icon: Rocket,
      title: "Self-starter",
      description: "Built quantum projects before most peers learned Qiskit",
      color: "cyan"
    },
    {
      icon: Trophy,
      title: "Problem-solver",
      description: "Led team to national-level hackathon finals",
      color: "violet"
    },
    {
      icon: Zap,
      title: "Production-minded",
      description: "Shipping code to IBM's production backends",
      color: "cyan"
    },
    {
      icon: Target,
      title: "Adaptable",
      description: "Quantum, ML, and full-stack seamlessly",
      color: "green"
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      cyan: {
        bg: "bg-cyan-500/10",
        text: "text-cyan-400",
        border: "hover:border-cyan-400"
      },
      violet: {
        bg: "bg-violet-500/10",
        text: "text-violet-400",
        border: "hover:border-violet-400"
      },
      green: {
        bg: "bg-green-500/10",
        text: "text-green-400",
        border: "hover:border-green-400"
      }
    }
    return colors[color] || colors.cyan
  }

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-zinc-400 text-base md:text-lg max-w-2xl">
              {branding.unique_positioning}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
            <motion.div
              variants={itemVariants}
              className="glass-card p-5 md:p-6 transition-colors hover:border-cyan-400"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4">
                <Rocket className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Who I Am</h3>
              <p className="text-zinc-400 text-sm md:leading-relaxed">
                {about.who_i_am}
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass-card p-5 md:p-6 transition-colors hover:border-violet-400"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-violet-500/10 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">What I'm Doing</h3>
              <p className="text-zinc-400 text-sm md:leading-relaxed">
                {about.what_im_doing_now}
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass-card p-5 md:p-6 transition-colors hover:border-green-400"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                <Target className="w-5 h-5 md:w-6 md:h-6 text-green-400" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">What I Aim For</h3>
              <p className="text-zinc-400 text-sm md:leading-relaxed">
                {about.what_i_aim_to_become}
              </p>
            </motion.div>
          </div>

          <motion.div variants={itemVariants}>
            <h3 className="text-xl md:text-2xl font-semibold mb-6">My Strengths</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {weaknesses.map((item, index) => {
                const colors = getColorClasses(item.color)
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`glass-card p-4 flex flex-col gap-2 ${colors.border} transition-colors`}
                  >
                    <item.icon className={`w-5 h-5 ${colors.text}`} />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-zinc-500">{item.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About