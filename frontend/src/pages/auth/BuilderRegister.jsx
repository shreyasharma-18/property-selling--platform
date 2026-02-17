import { Link } from 'react-router-dom'
import BuilderRegisterForm from '../../components/forms/BuilderRegisterForm'
import { useTheme } from '../../context/ThemeContext'

const BuilderRegister = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="w-full max-w-[600px]">
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-2 rounded-full bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-110 transition-transform"
      >
        <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">
          {isDark ? 'light_mode' : 'dark_mode'}
        </span>
      </button>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-3xl">domain</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Register as a Builder</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Expand your reach and start managing your portfolio today
          </p>
        </div>

        <BuilderRegisterForm />

        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-400 text-center">
            By registering, you agree to our{' '}
            <a href="/terms" className="underline hover:text-slate-600 dark:hover:text-slate-300">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="underline hover:text-slate-600 dark:hover:text-slate-300">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default BuilderRegister