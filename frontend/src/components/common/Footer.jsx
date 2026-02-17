import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-16 mt-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <Link to="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-4xl">home_work</span>
            <span className="text-2xl font-bold tracking-tight">First-Buy</span>
          </Link>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-400">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Cookie Settings
            </Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-slate-500">
          <p>© 2025 First-Buy. All rights reserved. Owned and operated by Aurevo28 Proptech Pvt. Ltd.</p>
          <p className="mt-2">
            Contact:{' '}
            <a
              href="mailto:first.buyrewards@gmail.com"
              className="hover:text-white transition-colors underline decoration-primary/50"
            >
              first.buyrewards@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer