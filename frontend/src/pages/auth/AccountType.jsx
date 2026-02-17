import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

const AccountType = () => {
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
              <span className="material-symbols-outlined text-white text-3xl">home_work</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Join as</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Choose the account type that best fits your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/register/user"
            className="group p-8 border-2 border-slate-200 dark:border-slate-700 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <div className="w-20 h-20 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-4xl">person</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Home Buyer</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Scan bills, earn credits, and invest in properties
            </p>
          </Link>

          <Link
            to="/register/builder"
            className="group p-8 border-2 border-slate-200 dark:border-slate-700 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <div className="w-20 h-20 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-4xl">domain</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Property Builder</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              List properties and connect with qualified buyers
            </p>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AccountType