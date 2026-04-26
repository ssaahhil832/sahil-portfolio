import { portfolioData } from '../data/portfolioData'

function Footer() {
  const { personal_info, branding } = portfolioData

  return (
    <footer className="py-8 md:py-12 border-t border-zinc-800">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg md:text-xl font-bold text-gradient mb-1 md:mb-2">{personal_info.name}</p>
            <p className="text-zinc-500 text-sm">{branding.tagline}</p>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <span>© {new Date().getFullYear()} All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer