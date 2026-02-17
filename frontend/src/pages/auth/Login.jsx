import React, { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

const Login = () => {
  const { isDark, toggleTheme } = useTheme()
  const { userType = 'user' } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic here
    console.log(formData)
  }

  return (
    <div className="w-full min-h-screen bg-white flex overflow-hidden">
      {/* Left Side - Background Image with Features */}
      <div 
        className="hidden lg:flex w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-700/85" />
        
        {/* Logo */}
        <div className="absolute top-6 left-6 z-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-xl">
                home_work
              </span>
            </div>
            <span className="text-white font-bold text-lg">First-Buy</span>
          </Link>
        </div>

        <div className="absolute inset-0 flex flex-col justify-between p-12">
          <div />
          
          {/* Content */}
          <div className="text-white">
            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Turn your daily bills into property credit.
            </h2>
            <p className="text-lg text-white/90 mb-12">
              Join thousands of future homeowners scanning utility bills and everyday receipts to earn rewards for their first home deposit.
            </p>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white text-2xl">receipt</span>
                </div>
                <span className="text-white font-semibold">Scan any bill to earn instant credits</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white text-2xl">trending_up</span>
                </div>
                <span className="text-white font-semibold">Track your growing down payment fund</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white text-2xl">home</span>
                </div>
                <span className="text-white font-semibold">Exclusive access to partner developments</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-sm text-white/70">
            © 2024 First-Buy Platform. Empowering new homeowners.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 bg-white/95 dark:bg-slate-950 flex items-center justify-center p-4 lg:p-8 relative overflow-y-auto">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors z-10"
          aria-label="Toggle theme"
        >
          <span className="material-symbols-outlined text-slate-700 dark:text-amber-400">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        <div className="w-full max-w-[450px]">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {userType === 'builder' ? 'Login as Builder' : 'Login as User'}
            </h1>
            <p className="text-slate-600 dark:text-gray-400 text-sm">
              {userType === 'builder'
                ? 'List new developments and connect with qualified buyers'
                : 'Start your journey to home ownership'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400"
                placeholder="Enter your name"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400"
                placeholder="abc@gmail.com"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400"
                placeholder="+91"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400"
                placeholder="••••••••"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400"
                placeholder="••••••••"
              />
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mt-6"
            >
              Sign In ✈️
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-8 text-center space-y-3">
            <div className="text-slate-600 dark:text-gray-400 text-sm">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-700 font-bold transition-colors"
              >
                Sign In
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-gray-500">
              By signing up, you agree to our{' '}
              <Link to="#" className="text-blue-600 hover:underline">
                Terms of Service
              </Link>
              {' '}and{' '}
              <Link to="#" className="text-blue-600 hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login