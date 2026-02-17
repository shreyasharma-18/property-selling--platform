import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { propertyService } from '../../services/propertyService'
import PropertyForm from '../../components/forms/PropertyForm'
import toast from 'react-hot-toast'

const CreateListing = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    
    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImages(prev => [...prev, {
          url: reader.result,
          file,
          isPrimary: prev.length === 0 // First image is primary by default
        }])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const setPrimaryImage = (index) => {
    setImages(prev => prev.map((img, i) => ({
      ...img,
      isPrimary: i === index
    })))
  }

  const handleSubmit = async (formData) => {
    if (images.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    setLoading(true)
    try {
      // Create property
      const propertyData = {
        ...formData,
        images: images.map(img => ({
          url: img.url,
          isPrimary: img.isPrimary
        }))
      }

      const { data } = await propertyService.createProperty(propertyData)
      
      toast.success('Property created successfully!')
      navigate(`/properties/${data.property._id}`)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create property')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Create New Listing</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Fill in the details below to list your property
        </p>
      </div>

      {/* Image Upload */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">photo_library</span>
          Property Images
        </h2>

        <div className="mb-4">
          <label className="cursor-pointer">
            <div className="border-2 border-dashed border-border-light dark:border-border-dark rounded-2xl p-8 text-center hover:border-primary/50 transition-colors">
              <span className="material-symbols-outlined text-4xl text-primary mb-2">cloud_upload</span>
              <p className="font-medium mb-1">Click to upload images</p>
              <p className="text-sm text-slate-500">JPG, PNG up to 10MB each</p>
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image.url}
                  alt={`Property ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                  {!image.isPrimary && (
                    <button
                      onClick={() => setPrimaryImage(index)}
                      className="p-1 bg-white rounded-full hover:scale-110 transition-transform"
                      title="Set as primary"
                    >
                      <span className="material-symbols-outlined text-sm text-primary">star</span>
                    </button>
                  )}
                  <button
                    onClick={() => removeImage(index)}
                    className="p-1 bg-white rounded-full hover:scale-110 transition-transform"
                    title="Remove"
                  >
                    <span className="material-symbols-outlined text-sm text-red-500">delete</span>
                  </button>
                </div>
                {image.isPrimary && (
                  <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
                    Primary
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Property Form */}
      <PropertyForm
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  )
}

export default CreateListing