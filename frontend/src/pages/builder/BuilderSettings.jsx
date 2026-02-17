import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { builderService } from '../../services/builderService'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const BuilderSettings = () => {
  const { user, logout } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    companyName: user?.companyName || '',
    contactPerson: user?.contactPerson || '',
    phone: user?.phone || '',
    website: user?.website || '',
    businessAddress: user?.businessAddress || {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    }
  })

  const [notificationPreferences, setNotificationPreferences] = useState({
    newInvestment: user?.notificationPreferences?.newInvestment ?? true,
    propertyInquiries: user?.notificationPreferences?.propertyInquiries ?? true,
    weeklyReport: user?.notificationPreferences?.weeklyReport ?? true
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value
        }
      })
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await builderService.updateProfile(formData)
      toast.success('Profile updated successfully')
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const handleNotificationChange = async (key, value) => {
    const newPreferences = {
      ...notificationPreferences,
      [key]: value
    }
    setNotificationPreferences(newPreferences)
    
    try {
      await builderService.updateSettings({
        notificationPreferences: newPreferences
      })
      toast.success('Preferences updated')
    } catch (error) {
      toast.error('Failed to update preferences')
    }
  }

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = async () => {
      try {
        await builderService.updateLogo(reader.result)
        toast.success('Logo updated successfully')
      } catch (error) {
        toast.error('Failed to update logo')
      }
    }
    reader.readAsDataURL(file)
  }

  const teamMembers = user?.teamMembers || [
    { name: 'Admin User', email: 'admin@company.com', role: 'Owner' },
    { name: 'John Doe', email: 'john@company.com', role: 'Manager' }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Builder Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Configure your company profile and account preferences
        </p>
      </div>

      {/* Company Profile */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">domain</span>
            Company Profile
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold overflow-hidden">
                {user?.logo ? (
                  <img src={user.logo} alt={user.companyName} className="w-full h-full object-cover" />
                ) : (
                  user?.companyName?.charAt(0) || 'B'
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <span className="material-symbols-outlined text-sm">photo_camera</span>
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            </div>
            <div>
              <h3 className="font-bold text-lg">{user?.companyName}</h3>
              <p className="text-sm text-slate-500">Member since {new Date(user?.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Registration ID
              </label>
              <input
                type="text"
                value={user?.registrationId || ''}
                disabled
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-100 dark:bg-slate-700 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Contact Person
              </label>
              <input
                type="text"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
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
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Work Email
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-100 dark:bg-slate-700 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Website
              </label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Business Address
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="businessAddress.street"
                value={formData.businessAddress.street}
                onChange={handleChange}
                placeholder="Street Address"
                className="md:col-span-2 px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                type="text"
                name="businessAddress.city"
                value={formData.businessAddress.city}
                onChange={handleChange}
                placeholder="City"
                className="px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                type="text"
                name="businessAddress.state"
                value={formData.businessAddress.state}
                onChange={handleChange}
                placeholder="State"
                className="px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                type="text"
                name="businessAddress.zipCode"
                value={formData.businessAddress.zipCode}
                onChange={handleChange}
                placeholder="ZIP Code"
                className="px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                type="text"
                name="businessAddress.country"
                value={formData.businessAddress.country}
                onChange={handleChange}
                placeholder="Country"
                className="px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-border-light dark:border-border-dark">
            <Button type="submit" variant="primary" loading={loading}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">notifications_active</span>
          Notification Preferences
        </h2>

        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div>
              <p className="font-medium">New Investment Alerts</p>
              <p className="text-sm text-slate-500">Receive instant notification when an investor buys credits</p>
            </div>
            <input
              type="checkbox"
              checked={notificationPreferences.newInvestment}
              onChange={(e) => handleNotificationChange('newInvestment', e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div>
              <p className="font-medium">Property Inquiries</p>
              <p className="text-sm text-slate-500">Get notified when potential buyers message about your listings</p>
            </div>
            <input
              type="checkbox"
              checked={notificationPreferences.propertyInquiries}
              onChange={(e) => handleNotificationChange('propertyInquiries', e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div>
              <p className="font-medium">Weekly Performance Report</p>
              <p className="text-sm text-slate-500">A summary of your portfolio activity every Monday</p>
            </div>
            <input
              type="checkbox"
              checked={notificationPreferences.weeklyReport}
              onChange={(e) => handleNotificationChange('weeklyReport', e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
            />
          </label>
        </div>
      </div>

      {/* Team Management */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">group</span>
            Team Management
          </h2>
          <Button variant="secondary" size="sm" icon="add">Add Member</Button>
        </div>

        <div className="space-y-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-slate-500">{member.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-500">{member.role}</span>
                <button className="text-red-500 hover:text-red-600">
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">security</span>
          Security
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold mb-4">Change Password</h3>
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Current Password"
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                type="password"
                placeholder="New Password"
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <Button variant="secondary" fullWidth>Update Password</Button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Two-Factor Authentication</h3>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold">Active</span>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              Secure your account using TOTP applications like Google Authenticator or Authy.
            </p>
            <Button variant="secondary" fullWidth>Manage 2FA Settings</Button>
          </div>
        </div>
      </div>

      {/* Sign Out */}
      <div className="flex justify-end">
        <Button variant="danger" onClick={logout} icon="logout">
          Sign Out
        </Button>
      </div>
    </div>
  )
}

export default BuilderSettings