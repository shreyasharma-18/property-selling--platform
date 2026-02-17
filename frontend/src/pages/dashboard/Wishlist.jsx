import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { userService } from '../../services/userService'
import PropertyCard from '../../components/common/PropertyCard'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWishlist()
  }, [])

  const loadWishlist = async () => {
    try {
      const { data } = await userService.getWishlist()
      setWishlist(data.wishlist)
    } catch (error) {
      toast.error('Failed to load wishlist')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async (propertyId) => {
    try {
      await userService.removeFromWishlist(propertyId)
      toast.success('Removed from wishlist')
      loadWishlist()
    } catch (error) {
      toast.error('Failed to remove from wishlist')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const properties = wishlist?.properties || []

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Wishlist</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            You have {properties.length} saved {properties.length === 1 ? 'property' : 'properties'}
          </p>
        </div>
        <Link to="/properties">
          <Button icon="search">Browse Properties</Button>
        </Link>
      </div>

      {properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((item) => (
            <div key={item.property._id} className="relative">
              <PropertyCard property={item.property} />
              <button
                onClick={() => handleRemove(item.property._id)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-500 shadow-lg hover:scale-110 transition-transform"
              >
                <span className="material-symbols-outlined filled">favorite</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-card-dark rounded-3xl border border-border-light dark:border-border-dark p-16 text-center">
          <span className="material-symbols-outlined text-7xl text-slate-300 mb-4">
            favorite
          </span>
          <h3 className="text-2xl font-bold mb-2">Your wishlist is empty</h3>
          <p className="text-slate-500 mb-8">
            Start saving properties you're interested in and track your progress
          </p>
          <Link to="/properties">
            <Button icon="search" size="lg">Browse Properties</Button>
          </Link>
        </div>
      )}
    </div>
  )
}

export default Wishlist