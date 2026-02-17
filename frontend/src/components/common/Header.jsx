import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const Header = () => {
  const { user, role, isAuthenticated, logout, loading } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()

  // 🔥 Prevent rendering before auth loads
  if (loading) return null

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Platform', path: '/platform' },
    { name: 'Properties', path: '/properties' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Reviews', path: '/reviews' },
    ...(isAuthenticated && role?.toLowerCase() === 'builder'
      ? [{ name: 'Builder Dashboard', path: '/builder/dashboard' }]
      : [])
  ]

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-light dark:border-border-dark bg-white/90 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">
              home_work
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              First-Buy
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="nav-link hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? (
                <span className="material-symbols-outlined text-amber-400 text-2xl font-light">brightness_7</span>
              ) : (
                <span className="material-symbols-outlined text-slate-700 text-2xl font-light">brightness_4</span>
              )}
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-3 pl-3 border-l border-border-light dark:border-border-dark">
                {/* Profile Circle - prefer avatar if available */}
                <Link
                  to={role?.toLowerCase() === 'builder' ? '/builder/dashboard' : '/dashboard'}
                  className="h-9 w-9 rounded-full overflow-hidden bg-primary flex items-center justify-center text-white font-medium shadow-sm ring-2 ring-white dark:ring-slate-800"
                >
                  {(
                    user?.avatar || user?.photo || user?.profilePhoto || user?.image
                  ) ? (
                    <img
                      src={user.avatar || user.photo || user.profilePhoto || user.image}
                      alt={user?.name || 'Profile'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white">{user?.name?.charAt(0) || 'U'}</span>
                  )}
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pl-3 border-l border-border-light dark:border-border-dark">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
                >
                  Log In
                </Link>
              </div>
            )}

          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
