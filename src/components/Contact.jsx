import { motion } from 'framer-motion'
import { MapPin, Phone, Send } from 'lucide-react'
import { MailIcon, GithubIcon, LinkedinIcon } from './Icons'
import { portfolioData } from '../data/portfolioData'

function Contact() {
  const { personal_info, contact_links } = portfolioData

  const contactInfo = [
    {
      icon: MailIcon,
      label: "Email",
      value: personal_info.email,
      href: `mailto:${personal_info.email}`
    },
    {
      icon: Phone,
      label: "Phone",
      value: personal_info.phone,
      href: `tel:${personal_info.phone}`
    },
    {
      icon: MapPin,
      label: "Location",
      value: personal_info.location,
      href: null
    }
  ]

  const socialLinks = [
    {
      icon: GithubIcon,
      label: "GitHub",
      href: contact_links.github
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      href: contact_links.linkedin
    },
    {
      icon: MailIcon,
      label: "Email",
      href: `mailto:${personal_info.email}`
    }
  ]

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto">
            Have a question or want to work together? Drop me a message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold mb-5">Contact Info</h3>
              
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href || '#'}
                    target={item.href?.startsWith('http') ? '_blank' : '_self'}
                    rel={item.href?.startsWith('http') ? 'noopener noreferrer' : ''}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-3 ${item.href ? 'hover:text-cyan-400' : ''} transition-colors`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">{item.label}</p>
                      <p className="text-sm truncate">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold mb-5">Send Message</h3>
              
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm text-zinc-500 mb-1.5">Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-500 mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-500 mb-1.5">Message</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors text-sm resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-400 text-zinc-950 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all text-sm"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12"
        >
          <div className="glass-card p-4 md:p-5 flex flex-wrap justify-center items-center gap-3 md:gap-4">
            <span className="text-zinc-500 text-sm">Find me on:</span>
            <div className="flex flex-wrap justify-center gap-2">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-cyan-500/20 hover:text-cyan-400 transition-all text-sm"
                >
                  <social.icon className="w-4 h-4" />
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact