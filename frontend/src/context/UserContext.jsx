import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { userService } from '../services/userService'
import toast from 'react-hot-toast'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const { user: authUser, isAuthenticated } = useAuth()
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState(null)
  const [wishlist, setWishlist] = useState(null)
  const [recentBills, setRecentBills] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])

  useEffect(() => {
    if (isAuthenticated && authUser) {
      loadUserData()
      loadUserStats()
      loadWishlist()
    }
  }, [isAuthenticated, authUser])

  const loadUserData = async () => {
    setLoading(true)
    try {
      const { data } = await userService.getProfile()
      setUserData(data.user)
    } catch (error) {
      toast.error('Failed to load user data')
    } finally {
      setLoading(false)
    }
  }

  const loadUserStats = async () => {
    try {
      const { data } = await userService.getUserStats()
      setStats(data.stats)
      setRecentBills(data.recentBills || [])
      setRecentTransactions(data.recentTransactions || [])
    } catch (error) {
      console.error('Failed to load user stats:', error)
    }
  }

  const loadWishlist = async () => {
    try {
      const { data } = await userService.getWishlist()
      setWishlist(data.wishlist)
    } catch (error) {
      console.error('Failed to load wishlist:', error)
    }
  }

  const updateProfile = async (profileData) => {
    try {
      const { data } = await userService.updateProfile(profileData)
      setUserData(data.user)
      toast.success('Profile updated successfully')
      return { success: true }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile')
      return { success: false }
    }
  }

  const updateAvatar = async (avatar) => {
    try {
      const { data } = await userService.updateAvatar(avatar)
      setUserData(data.user)
      toast.success('Avatar updated successfully')
      return { success: true }
    } catch (error) {
      toast.error('Failed to update avatar')
      return { success: false }
    }
  }

  const updateNotificationPreferences = async (preferences) => {
    try {
      const { data } = await userService.updateNotificationPreferences(preferences)
      setUserData(prev => ({
        ...prev,
        notificationPreferences: data.preferences
      }))
      toast.success('Notification preferences updated')
      return { success: true }
    } catch (error) {
      toast.error('Failed to update preferences')
      return { success: false }
    }
  }

  const addToWishlist = async (propertyId) => {
    try {
      const { data } = await userService.addToWishlist(propertyId)
      setWishlist(data.wishlist)
      toast.success('Added to wishlist')
      return { success: true }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to wishlist')
      return { success: false }
    }
  }

  const removeFromWishlist = async (propertyId) => {
    try {
      const { data } = await userService.removeFromWishlist(propertyId)
      setWishlist(data.wishlist)
      toast.success('Removed from wishlist')
      return { success: true }
    } catch (error) {
      toast.error('Failed to remove from wishlist')
      return { success: false }
    }
  }

  const checkInWishlist = (propertyId) => {
    if (!wishlist?.properties) return false
    return wishlist.properties.some(item => item.property._id === propertyId)
  }

  const refreshStats = () => {
    loadUserStats()
  }

  const refreshWishlist = () => {
    loadWishlist()
  }

  const value = {
    userData,
    loading,
    stats,
    wishlist,
    recentBills,
    recentTransactions,
    updateProfile,
    updateAvatar,
    updateNotificationPreferences,
    addToWishlist,
    removeFromWishlist,
    checkInWishlist,
    refreshStats,
    refreshWishlist,
    credits: userData?.credits || 0,
    rewardPoints: userData?.rewardPoints || 0,
    membershipTier: userData?.membershipTier || 'Silver',
    billsScanned: userData?.billsScanned || 0
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}