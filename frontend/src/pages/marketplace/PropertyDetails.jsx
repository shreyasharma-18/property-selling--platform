import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { propertyService } from '../../services/propertyService'
import { userService } from '../../services/userService'
import { rewardService } from '../../services/rewardService'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const PropertyDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [inWishlist, setInWishlist] = useState(false)
  const [showInvestModal, setShowInvestModal] = useState(false)
  const [investing, setInvesting] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    loadProperty()
    checkWishlist()
  }, [id])

  const loadProperty = async () => {
    try {
      const { data } = await propertyService.getPropertyById(id)
      setProperty(data.property)
    } catch (error) {
      toast.error('Failed to load property details')
      navigate('/properties')
    } finally {
      setLoading(false)
    }
  }

  const checkWishlist = async () => {
    if (!isAuthenticated) return
    try {
      const { data } = await userService.getWishlist()
      const exists = data.wishlist?.properties?.some(
        item => item.property._id === id
      )
      setInWishlist(exists)
    } catch (error) {
      console.error('Failed to check wishlist')
    }
  }

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    try {
      if (inWishlist) {
        await userService.removeFromWishlist(id)
        setInWishlist(false)
        toast.success('Removed from wishlist')
      } else {
        await userService.addToWishlist(id)
        setInWishlist(true)
        toast.success('Added to wishlist')
      }
    } catch (error) {
      toast.error('Failed to update wishlist')
    }
  }

  const handleInvest = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    setInvesting(true)
    try {
      await rewardService.redeemCredits(id)
      toast.success('Investment successful!')
      setShowInvestModal(false)
      loadProperty()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to invest')
    } finally {
      setInvesting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
        <Header />
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (!property) return null

  const canAfford = user?.credits >= property.pricing?.stakePrice

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <Link to="/properties" className="text-slate-500 hover:text-primary transition-colors">
            Properties
          </Link>
          <span className="material-symbols-outlined text-sm text-slate-400">chevron_right</span>
          <span className="font-medium">{property.name}</span>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="col-span-4 lg:col-span-3 aspect-video rounded-2xl overflow-hidden">
            <img
              src={property.images[selectedImage]?.url || 'https://via.placeholder.com/800x400'}
              alt={property.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden lg:block col-span-1 space-y-4">
            {property.images?.slice(0, 3).map((image, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-video rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                  selectedImage === index ? 'border-primary' : 'border-transparent hover:border-primary/50'
                }`}
              >
                <img src={image.url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
                {property.name}
              </h1>
              <div className="flex items-center gap-2 text-slate-500">
                <span className="material-symbols-outlined text-sm">location_on</span>
                {property.location?.city}, {property.location?.state}
              </div>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Specifications */}
            <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6">
              <h2 className="text-xl font-bold mb-6">Specifications</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {property.specifications?.bedrooms && (
                  <div>
                    <p className="text-sm text-slate-500">Bedrooms</p>
                    <p className="text-lg font-bold">{property.specifications.bedrooms}</p>
                  </div>
                )}
                {property.specifications?.bathrooms && (
                  <div>
                    <p className="text-sm text-slate-500">Bathrooms</p>
                    <p className="text-lg font-bold">{property.specifications.bathrooms}</p>
                  </div>
                )}
                {property.specifications?.area && (
                  <div>
                    <p className="text-sm text-slate-500">Area</p>
                    <p className="text-lg font-bold">{property.specifications.area} sq ft</p>
                  </div>
                )}
                {property.specifications?.yearBuilt && (
                  <div>
                    <p className="text-sm text-slate-500">Year Built</p>
                    <p className="text-lg font-bold">{property.specifications.yearBuilt}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Amenities */}
            {property.amenities?.length > 0 && (
              <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6">
                <h2 className="text-xl font-bold mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-sm">check</span>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-slate-500 mb-1">Stake Price</p>
                <p className="text-3xl font-bold text-primary">
                  {property.pricing?.stakePrice?.toLocaleString()} <span className="text-sm">CREDITS</span>
                </p>
              </div>

              {property.yield?.current && (
                <div className="mb-6">
                  <p className="text-sm text-slate-500 mb-1">Annual Yield</p>
                  <p className="text-2xl font-bold text-emerald-500">{property.yield.current}%</p>
                </div>
              )}

              {property.investmentProgress && (
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-bold">{property.investmentProgress.percentage?.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${property.investmentProgress.percentage || 0}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => setShowInvestModal(true)}
                  disabled={!isAuthenticated || !canAfford}
                >
                  {!isAuthenticated
                    ? 'Sign in to Invest'
                    : !canAfford
                    ? 'Insufficient Credits'
                    : 'Invest Now'}
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  icon={inWishlist ? 'favorite' : 'favorite_border'}
                  onClick={handleWishlist}
                >
                  {inWishlist ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </Button>
              </div>

              {isAuthenticated && !canAfford && (
                <p className="text-xs text-amber-500 text-center mt-4">
                  You need {property.pricing?.stakePrice - user?.credits} more credits
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Invest Modal */}
      {showInvestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white dark:bg-card-dark rounded-3xl max-w-md w-full p-8">
            <h3 className="text-2xl font-bold mb-4">Confirm Investment</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-slate-500">Property</span>
                <span className="font-bold">{property.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Stake Price</span>
                <span className="font-bold text-primary">{property.pricing?.stakePrice} CREDITS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Your Balance</span>
                <span className="font-bold">{user?.credits} CREDITS</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-border-light dark:border-border-dark">
                <span className="text-slate-500">Remaining Balance</span>
                <span className="font-bold text-lg">
                  {user?.credits - property.pricing?.stakePrice} CREDITS
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowInvestModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                fullWidth
                loading={investing}
                onClick={handleInvest}
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default PropertyDetails