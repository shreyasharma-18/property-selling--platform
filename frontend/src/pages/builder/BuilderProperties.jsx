import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { builderService } from '../../services/builderService'
import { propertyService } from '../../services/propertyService'
import Button from '../../components/common/Button'
import { formatNumber } from '../../utils/helpers'
import toast from 'react-hot-toast'

const BuilderProperties = () => {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    try {
      const { data } = await builderService.getProperties()
      setProperties(data.properties)
    } catch (error) {
      toast.error('Failed to load properties')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedProperty) return
    
    try {
      await propertyService.deleteProperty(selectedProperty._id)
      toast.success('Property deleted successfully')
      setShowDeleteModal(false)
      loadProperties()
    } catch (error) {
      toast.error('Failed to delete property')
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      draft: { color: 'bg-slate-500/10 text-slate-500', label: 'Draft' },
      active: { color: 'bg-emerald-500/10 text-emerald-500', label: 'Active' },
      sold_out: { color: 'bg-red-500/10 text-red-500', label: 'Sold Out' },
      coming_soon: { color: 'bg-amber-500/10 text-amber-500', label: 'Coming Soon' }
    }
    const config = statusConfig[status] || statusConfig.draft
    return <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${config.color}`}>{config.label}</span>
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Properties</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Manage your property listings and track investment progress
          </p>
        </div>
        <Link to="/builder/create-listing">
          <Button icon="add_circle">Add New Property</Button>
        </Link>
      </div>

      {properties.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {properties.map((property) => (
            <div
              key={property._id}
              className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden hover:border-primary/50 transition-all"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-64 h-48 md:h-auto">
                  <img
                    src={property.images?.[0]?.url || 'https://via.placeholder.com/400x300'}
                    alt={property.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{property.name}</h3>
                      <p className="text-sm text-slate-500">
                        {property.location?.city}, {property.location?.state}
                      </p>
                    </div>
                    {getStatusBadge(property.status)}
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                    {property.description}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-slate-500">Stake Price</p>
                      <p className="font-bold text-primary">{formatNumber(property.pricing?.stakePrice)} CREDITS</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Current Yield</p>
                      <p className="font-bold text-emerald-500">{property.yield?.current || 0}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Investors</p>
                      <p className="font-bold">{property.interestedBuyers?.length || 0}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Views</p>
                      <p className="font-bold">{formatNumber(property.views || 0)}</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {property.investmentProgress && (
                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Investment Progress</span>
                        <span className="font-bold text-primary">
                          {formatNumber(property.investmentProgress.current || 0)} / {formatNumber(property.investmentProgress.target || 0)} CREDITS
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${property.investmentProgress.percentage || 0}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Link to={`/properties/${property._id}`} className="flex-1">
                      <Button variant="secondary" fullWidth>View Details</Button>
                    </Link>
                    <Link to={`/builder/edit-listing/${property._id}`} className="flex-1">
                      <Button variant="secondary" fullWidth icon="edit">Edit</Button>
                    </Link>
                    <Button
                      variant="danger"
                      onClick={() => {
                        setSelectedProperty(property)
                        setShowDeleteModal(true)
                      }}
                      icon="delete"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-16 text-center">
          <span className="material-symbols-outlined text-7xl text-slate-300 mb-4">
            apartment
          </span>
          <h3 className="text-2xl font-bold mb-2">No properties yet</h3>
          <p className="text-slate-500 mb-8">
            Start by creating your first property listing
          </p>
          <Link to="/builder/create-listing">
            <Button icon="add_circle" size="lg">Create Your First Listing</Button>
          </Link>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white dark:bg-card-dark rounded-3xl max-w-md w-full p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4">
                <span className="material-symbols-outlined text-3xl">warning</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Delete Property</h3>
              <p className="text-slate-500">
                Are you sure you want to delete "{selectedProperty?.name}"? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                fullWidth
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BuilderProperties