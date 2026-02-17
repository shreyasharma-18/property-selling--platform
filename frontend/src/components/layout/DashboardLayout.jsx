import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const DashboardLayout = () => {
  const { role, user, logout } = useAuth()
  const location = useLocation()

  const isBuilder = role === 'builder'

  const navLinks = isBuilder
    ? [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/builder/dashboard' },
        { name: 'My Properties', path: '/builder/properties' },
        { name: 'Create Listing', path: '/builder/create' },
        { name: 'Settings', path: '/builder/settings' }
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'My Rewards', path: '/rewards' },
        { name: 'Saved Properties', path: '/saved' },
        { name: 'Settings', path: '/settings' }
      ]

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 shadow-lg p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-8 text-primary">
            {isBuilder ? 'Builder Panel' : 'User Panel'}
          </h2>

          <nav className="space-y-4">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-4 py-2 rounded-lg transition ${
                  location.pathname === link.path
                    ? 'bg-primary text-white'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <button
          onClick={logout}
          className="mt-10 px-4 py-2 bg-red-500 text-white rounded-lg hover:opacity-90"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">
            Welcome, {user?.name || user?.companyName}
          </h1>
        </div>

        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
