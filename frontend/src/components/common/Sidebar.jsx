import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Sidebar = ({ builder = false }) => {
  const { user } = useAuth()

  const userNavItems = [
    { name: 'Home', path: '/', icon: 'home' },
    { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { name: 'Profile', path: '/dashboard/profile', icon: 'person' },
    { name: 'Bills History', path: '/dashboard/bills', icon: 'receipt_long' },
    { name: 'Credits', path: '/dashboard/credits', icon: 'account_balance_wallet' },
    { name: 'Rewards', path: '/dashboard/rewards', icon: 'stars' },
    { name: 'Wishlist', path: '/dashboard/wishlist', icon: 'favorite' },
    { name: 'Scan Bill', path: '/dashboard/scan', icon: 'document_scanner' },
  ]

  const builderNavItems = [
    { name: 'Home', path: '/', icon: 'home' },
    { name: 'Dashboard', path: '/builder/dashboard', icon: 'dashboard' },
    { name: 'My Properties', path: '/builder/properties', icon: 'apartment' },
    { name: 'Create Listing', path: '/builder/create-listing', icon: 'add_circle' },
    { name: 'Settings', path: '/builder/settings', icon: 'settings' },
    { name: 'Help Center', path: '/builder/help', icon: 'help' },
  ]

  const navItems = builder ? builderNavItems : userNavItems

  return (
    <aside className="w-64 shrink-0 min-h-[calc(100vh-4rem)] bg-white dark:bg-card-dark border-r border-border-light dark:border-border-dark p-4">
      <div className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-medium text-left group transition-all ${
                isActive
                  ? 'bg-primary/10 text-primary dark:bg-primary/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:translate-x-1'
              }`
            }
          >
            <span className="material-symbols-outlined group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-border-light dark:border-border-dark">
        <div className="flex items-center gap-3 px-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
            <p className="text-xs text-slate-500">
              {builder ? 'Builder Account' : `${user?.credits || 0} Credits`}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar