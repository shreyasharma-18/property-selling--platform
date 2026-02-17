import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

const LoginOptions = () => {
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()

  return (
    <div className="w-full min-h-screen bg-black flex overflow-hidden">
      {/* Left Side - Background Image */}
      <div 
        className="hidden lg:flex w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
          <h2 className="text-5xl font-bold mb-6">
            Your path to <span className="text-primary">Home Ownership</span> starts here.
          </h2>
          <p className="text-lg text-gray-200 mb-8">
            Join thousands of future homeowners turning everyday expenses into property equity.
          </p>
          <p className="text-sm text-gray-400">
            © 2024 First-Buy Technologies Inc. Empowering new homeowners.
          </p>
        </div>
      </div>

      {/* Right Side - Login Options */}
      <div className="w-full lg:w-1/2 bg-black dark:bg-slate-950 flex items-center justify-center p-4 lg:p-8 relative">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors z-10"
          aria-label="Toggle theme"
        >
          <span className="material-symbols-outlined text-amber-400">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        <div className="w-full max-w-[500px]">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400 text-lg">
              Select your account type to continue
            </p>
          </div>

          {/* Login Options */}
          <div className="space-y-4">
            {/* User Login */}
            <button
              onClick={() => navigate('/login/user')}
              className="w-full group p-6 bg-slate-800/50 border border-slate-700 hover:border-primary hover:bg-slate-800 rounded-2xl transition-all duration-300 text-left"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mt-1 group-hover:bg-primary/30 transition-colors">
                    <span className="material-symbols-outlined text-primary text-2xl">person</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Login as User</h3>
                    <p className="text-gray-400 text-sm">
                      Manage your bills, earn credits, and view property stakes.
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 group-hover:text-primary transition-colors mt-1">
                  arrow_forward
                </span>
              </div>
            </button>

            {/* Builder Login */}
            <button
              onClick={() => navigate('/login/builder')}
              className="w-full group p-6 bg-slate-800/50 border border-slate-700 hover:border-primary hover:bg-slate-800 rounded-2xl transition-all duration-300 text-left"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mt-1 group-hover:bg-primary/30 transition-colors">
                    <span className="material-symbols-outlined text-primary text-2xl">domain</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Login as Builder</h3>
                    <p className="text-gray-400 text-sm">
                      List new developments and connect with qualified buyers.
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 group-hover:text-primary transition-colors mt-1">
                  arrow_forward
                </span>
              </div>
            </button>
          </div>

          {/* Footer Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account yet?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-primary font-semibold hover:underline transition-colors"
              >
                Get Started
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginOptions
