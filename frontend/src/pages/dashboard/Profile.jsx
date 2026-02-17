import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { userService } from '../../services/userService'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, logout } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await userService.updateProfile(formData)
      toast.success('Profile updated successfully')
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const handleNotificationChange = async (key, value) => {
    try {
      await userService.updateNotificationPreferences({
        ...user?.notificationPreferences,
        [key]: value
      })
      toast.success('Preferences updated')
    } catch (error) {
      toast.error('Failed to update preferences')
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Profile Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Manage your account information and preferences
        </p>
      </div>

      <div className="bg-white dark:bg-card-dark rounded-3xl border border-border-light dark:border-border-dark p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold">
              {user?.name?.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-sm">photo_camera</span>
            </button>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name}</h2>
            <p className="text-slate-500">Member since {new Date(user?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Membership Tier
              </label>
              <div className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-border-light dark:border-border-dark text-slate-900 dark:text-white font-semibold">
                {user?.membershipTier || 'Silver'}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-border-light dark:border-border-dark">
            <Button type="button" variant="secondary" onClick={logout}>
              Sign Out
            </Button>
            <Button type="submit" variant="primary" loading={loading}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-card-dark rounded-3xl border border-border-light dark:border-border-dark p-8">
        <h2 className="text-xl font-bold mb-6">Notification Preferences</h2>
        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div>
              <p className="font-medium">Weekly property credit statement</p>
              <p className="text-sm text-slate-500">Receive a weekly summary of your earnings</p>
            </div>
            <input
              type="checkbox"
              defaultChecked={user?.notificationPreferences?.weeklyStatement}
              onChange={(e) => handleNotificationChange('weeklyStatement', e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div>
              <p className="font-medium">Personalized property match alerts</p>
              <p className="text-sm text-slate-500">Get notified when new properties match your criteria</p>
            </div>
            <input
              type="checkbox"
              defaultChecked={user?.notificationPreferences?.propertyAlerts}
              onChange={(e) => handleNotificationChange('propertyAlerts', e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div>
              <p className="font-medium">Marketing rewards & platform updates</p>
              <p className="text-sm text-slate-500">Stay informed about new features and bonus opportunities</p>
            </div>
            <input
              type="checkbox"
              defaultChecked={user?.notificationPreferences?.marketingUpdates}
              onChange={(e) => handleNotificationChange('marketingUpdates', e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
            />
          </label>
        </div>
      </div>

      <div className="bg-red-50/50 dark:bg-red-900/5 rounded-3xl border border-red-100 dark:border-red-900/20 p-8">
        <h2 className="text-xl font-bold text-red-600 dark:text-red-500 mb-2">Danger Zone</h2>
        <p className="text-red-600/80 dark:text-red-400/80 mb-6">
          Permanently delete your account and all associated reward data. This action is irreversible.
        </p>
        <Button variant="danger">Delete Account</Button>
      </div>
    </div>
  )
}

export default Profile