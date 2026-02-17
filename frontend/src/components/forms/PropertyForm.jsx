import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { PROPERTY_TYPES, AMENITIES } from '../../utils/constants'
import Button from '../common/Button'

const schema = yup.object({
  name: yup.string().required('Property name is required'),
  description: yup.string().required('Description is required'),
  location: yup.object({
    city: yup.string().required('City is required'),
    state: yup.string().required('State is required'),
    address: yup.string(),
    zipCode: yup.string(),
  }),
  propertyType: yup.string().required('Property type is required'),
  pricing: yup.object({
    stakePrice: yup.number().required('Stake price is required').positive(),
    stakeLimit: yup.number().positive(),
  }),
  specifications: yup.object({
    bedrooms: yup.string(),
    bathrooms: yup.string(),
    area: yup.number().positive(),
    yearBuilt: yup.number().min(1800).max(new Date().getFullYear()),
  }),
})

const PropertyForm = ({ initialData, onSubmit, loading = false }) => {
  const [selectedAmenities, setSelectedAmenities] = useState(initialData?.amenities || [])

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      location: {},
      pricing: {},
      specifications: {},
    }
  })

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }

  const onFormSubmit = (data) => {
    onSubmit({
      ...data,
      amenities: selectedAmenities,
    })
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <div className="bg-charcoal dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">info</span>
          Basic Information
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Property Name *
            </label>
            <input
              {...register('name')}
              type="text"
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.name ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
              } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
              placeholder="e.g. The Azure Lofts"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description *
            </label>
            <textarea
              {...register('description')}
              rows="4"
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.description ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
              } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white resize-none`}
              placeholder="Describe the property..."
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                City *
              </label>
              <input
                {...register('location.city')}
                type="text"
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.location?.city ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
                placeholder="e.g. Austin"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                State *
              </label>
              <input
                {...register('location.state')}
                type="text"
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.location?.state ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
                placeholder="e.g. TX"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Property Type *
            </label>
            <select
              {...register('propertyType')}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.propertyType ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                         } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
            >
              <option value="">Select type</option>
              {Object.values(PROPERTY_TYPES).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.propertyType && <p className="text-red-500 text-xs mt-1">{errors.propertyType.message}</p>}
          </div>
        </div>
      </div>

      <div className="bg-charcoal dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">payments</span>
          Pricing
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Stake Price (CREDITS) *
            </label>
            <input
              {...register('pricing.stakePrice')}
              type="number"
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.pricing?.stakePrice ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
              } bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white`}
              placeholder="5000"
            />
            {errors.pricing?.stakePrice && <p className="text-red-500 text-xs mt-1">{errors.pricing.stakePrice.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Stake Limit (Optional)
            </label>
            <input
              {...register('pricing.stakeLimit')}
              type="number"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              placeholder="500"
            />
          </div>
        </div>
      </div>

      <div className="bg-charcoal dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">architecture</span>
          Specifications
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Bedrooms
            </label>
            <input
              {...register('specifications.bedrooms')}
              type="text"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              placeholder="2 BR"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Bathrooms
            </label>
            <input
              {...register('specifications.bathrooms')}
              type="text"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              placeholder="2.5 BA"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Area (sq ft)
            </label>
            <input
              {...register('specifications.area')}
              type="number"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              placeholder="1450"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Year Built
            </label>
            <input
              {...register('specifications.yearBuilt')}
              type="number"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white"
              placeholder="2024"
            />
          </div>
        </div>
      </div>

      <div className="bg-charcoal dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">star</span>
          Amenities
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {AMENITIES.map((amenity) => (
            <label
              key={amenity}
              className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${
                selectedAmenities.includes(amenity)
                  ? 'border-primary bg-primary/5'
                  : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
              }`}
            >
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
                className="hidden"
              />
              <span className={`material-symbols-outlined ${
                selectedAmenities.includes(amenity) ? 'text-primary' : 'text-slate-400'
              }`}>
                check
              </span>
              <span className="text-sm">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-4 justify-end">
        <Button
          type="button"
          variant="secondary"
          size="lg"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
        >
          {initialData ? 'Update Property' : 'Create Property'}
        </Button>
      </div>
    </form>
  )
}

export default PropertyForm