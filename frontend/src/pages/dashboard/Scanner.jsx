import { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { billService } from '../../services/billService'
import Button from '../../components/common/Button'
import { calculatePoints } from '../../utils/helpers'
import toast from 'react-hot-toast'

const Scanner = () => {
  const navigate = useNavigate()
  const { membershipTier, refreshStats } = useUser()
  
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [step, setStep] = useState('upload') // upload, details, success
  const [billData, setBillData] = useState({
    merchant: {
      name: '',
      category: 'Other',
      location: ''
    },
    amount: '',
    date: new Date().toISOString().split('T')[0],
    receiptImage: null
  })
  const [calculatedRewards, setCalculatedRewards] = useState({
    points: 0,
    credits: 0,
    multiplier: 1
  })

  // Update calculated rewards when amount or category changes
  useEffect(() => {
    if (billData.amount && billData.merchant.category) {
      const rewards = calculatePoints(
        parseFloat(billData.amount),
        billData.merchant.category,
        membershipTier
      )
      setCalculatedRewards(rewards)
    }
  }, [billData.amount, billData.merchant.category, membershipTier])

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0]
    setFile(file)
    setPreview(URL.createObjectURL(file))
    setStep('details')
    
    // Simulate OCR processing
    setProcessing(true)
    setTimeout(() => {
      // Mock OCR result - in production, this would call an actual OCR API
      setBillData({
        merchant: {
          name: 'Whole Foods Market',
          category: 'Grocery',
          location: 'New York, NY'
        },
        amount: '45.67',
        date: new Date().toISOString().split('T')[0],
        receiptImage: preview
      })
      setProcessing(false)
    }, 2000)
  }, [preview])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.heic'],
      'application/pdf': ['.pdf']
    },
    maxSize: 10485760, // 10MB
    maxFiles: 1
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setBillData({
        ...billData,
        [parent]: {
          ...billData[parent],
          [child]: value
        }
      })
    } else {
      setBillData({
        ...billData,
        [name]: value
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!file) {
      toast.error('Please upload a receipt image')
      return
    }

    if (!billData.merchant.name || !billData.amount) {
      toast.error('Please fill in all required fields')
      return
    }

    setUploading(true)
    try {
      const billPayload = {
        merchant: billData.merchant,
        amount: parseFloat(billData.amount),
        date: billData.date,
        receiptImage: preview,
        category: billData.merchant.category,
        metadata: {
          ocrData: {
            confidence: 0.95,
            method: 'simulated'
          }
        }
      }

      const response = await billService.createBill(billPayload)
      
      if (response.status === 'success') {
        setStep('success')
        refreshStats() // Refresh user stats to show new credits
        toast.success('Bill submitted successfully!')
        
        // Automatically redirect after 3 seconds
        setTimeout(() => {
          navigate('/dashboard/bills')
        }, 3000)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit bill')
    } finally {
      setUploading(false)
    }
  }

  const handleReset = () => {
    setFile(null)
    setPreview(null)
    setStep('upload')
    setBillData({
      merchant: {
        name: '',
        category: 'Other',
        location: ''
      },
      amount: '',
      date: new Date().toISOString().split('T')[0],
      receiptImage: null
    })
  }

  const handleEdit = () => {
    setStep('details')
  }

  // Render upload step
  const renderUploadStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Upload Receipt</h2>
        <p className="text-slate-500 dark:text-slate-400">
          Take a photo or upload an image of your receipt
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-primary bg-primary/5'
            : 'border-border-light dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800/50'
        }`}
      >
        <input {...getInputProps()} />
        <span className="material-symbols-outlined text-6xl text-primary mb-4">
          {isDragActive ? 'scan' : 'cloud_upload'}
        </span>
        <p className="text-lg font-medium mb-2">
          {isDragActive ? 'Drop your receipt here' : 'Drag & drop your receipt'}
        </p>
        <p className="text-sm text-slate-500 mb-4">
          or click to browse files
        </p>
        <p className="text-xs text-slate-400">
          Supports JPG, PNG, PDF (Max 10MB)
        </p>
      </div>

      <div className="bg-gradient-to-r from-primary/5 to-purple-600/5 rounded-2xl p-6 border border-primary/20">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">info</span>
          Today's Bonus Categories
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-white dark:bg-card-dark rounded-xl">
            <span className="material-symbols-outlined text-primary text-2xl mb-1">bolt</span>
            <p className="font-medium text-sm">Utilities</p>
            <p className="text-xs text-emerald-500">2x Points</p>
          </div>
          <div className="text-center p-3 bg-white dark:bg-card-dark rounded-xl">
            <span className="material-symbols-outlined text-primary text-2xl mb-1">restaurant</span>
            <p className="font-medium text-sm">Dining</p>
            <p className="text-xs text-emerald-500">1.5x Points</p>
          </div>
          <div className="text-center p-3 bg-white dark:bg-card-dark rounded-xl">
            <span className="material-symbols-outlined text-primary text-2xl mb-1">local_grocery_store</span>
            <p className="font-medium text-sm">Grocery</p>
            <p className="text-xs text-emerald-500">1.2x Points</p>
          </div>
          <div className="text-center p-3 bg-white dark:bg-card-dark rounded-xl">
            <span className="material-symbols-outlined text-primary text-2xl mb-1">directions_car</span>
            <p className="font-medium text-sm">Transport</p>
            <p className="text-xs text-emerald-500">1.3x Points</p>
          </div>
        </div>
      </div>
    </div>
  )

  // Render details step
  const renderDetailsStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Receipt Details</h2>
        <button
          onClick={handleReset}
          className="text-slate-500 hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Preview */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden border border-border-light dark:border-border-dark">
            {preview ? (
              <img
                src={preview}
                alt="Receipt preview"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-slate-400">
                  image
                </span>
              </div>
            )}
          </div>
          {processing && (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-primary">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent"></div>
                <span className="text-sm">Processing receipt...</span>
              </div>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Merchant Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="merchant.name"
              value={billData.merchant.name}
              onChange={handleInputChange}
              disabled={processing}
              className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50"
              placeholder="e.g. Whole Foods Market"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              name="merchant.category"
              value={billData.merchant.category}
              onChange={handleInputChange}
              disabled={processing}
              className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50"
            >
              <option value="Grocery">Grocery</option>
              <option value="Utility">Utility</option>
              <option value="Dining">Dining</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Amount ($) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                name="amount"
                value={billData.amount}
                onChange={handleInputChange}
                disabled={processing}
                step="0.01"
                min="0"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={billData.date}
              onChange={handleInputChange}
              disabled={processing}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Location (Optional)
            </label>
            <input
              type="text"
              name="merchant.location"
              value={billData.merchant.location}
              onChange={handleInputChange}
              disabled={processing}
              className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50"
              placeholder="e.g. New York, NY"
            />
          </div>

          {/* Reward Preview */}
          {billData.amount && !processing && (
            <div className="bg-primary/5 rounded-xl p-4 mt-4">
              <h4 className="font-medium mb-3">You'll earn:</h4>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-slate-500">Points</p>
                  <p className="text-2xl font-bold text-primary">
                    {calculatedRewards.points}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Credits</p>
                  <p className="text-2xl font-bold text-emerald-500">
                    ${calculatedRewards.credits.toFixed(2)}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                {calculatedRewards.multiplier}x multiplier applied
              </p>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleReset}
              disabled={uploading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={uploading}
              disabled={processing || !billData.merchant.name || !billData.amount}
              fullWidth
            >
              Submit Receipt
            </Button>
          </div>
        </form>
      </div>
    </div>
  )

  // Render success step
  const renderSuccessStep = () => (
    <div className="text-center py-12 space-y-6">
      <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
        <span className="material-symbols-outlined text-5xl text-emerald-500">
          check_circle
        </span>
      </div>
      
      <div>
        <h2 className="text-3xl font-bold mb-2">Success!</h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Your receipt has been submitted for verification
        </p>
      </div>

      <div className="bg-primary/5 rounded-2xl p-6 max-w-md mx-auto">
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-600 dark:text-slate-400">Points Earned:</span>
          <span className="text-2xl font-bold text-primary">{calculatedRewards.points}</span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-600 dark:text-slate-400">Credits Value:</span>
          <span className="text-2xl font-bold text-emerald-500">
            ${calculatedRewards.credits.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-600 dark:text-slate-400">Status:</span>
          <span className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-sm font-medium">
            Pending Verification
          </span>
        </div>
      </div>

      <p className="text-sm text-slate-400">
        Redirecting to bills history in 3 seconds...
      </p>

      <div className="flex gap-4 justify-center pt-4">
        <Button variant="secondary" onClick={handleReset}>
          Scan Another Bill
        </Button>
        <Button variant="primary" onClick={() => navigate('/dashboard/bills')}>
          View All Bills
        </Button>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {['upload', 'details', 'success'].map((s, index) => (
            <div key={s} className="flex items-center flex-1">
              <div className="relative">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step === s
                      ? 'bg-primary text-white'
                      : index < ['upload', 'details', 'success'].indexOf(step)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                  }`}
                >
                  {index < ['upload', 'details', 'success'].indexOf(step) ? (
                    <span className="material-symbols-outlined text-sm">check</span>
                  ) : (
                    index + 1
                  )}
                </div>
              </div>
              {index < 2 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    index < ['upload', 'details', 'success'].indexOf(step)
                      ? 'bg-primary'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-sm text-slate-500">
          <span>Upload</span>
          <span>Details</span>
          <span>Success</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-card-dark rounded-3xl border border-border-light dark:border-border-dark p-8">
        {step === 'upload' && renderUploadStep()}
        {step === 'details' && renderDetailsStep()}
        {step === 'success' && renderSuccessStep()}
      </div>

      {/* Tips Section */}
      {step === 'upload' && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary">lightbulb</span>
            <div>
              <p className="font-medium text-sm">Good lighting</p>
              <p className="text-xs text-slate-500">Ensure the receipt is well-lit and readable</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary">crop</span>
            <div>
              <p className="font-medium text-sm">Crop properly</p>
              <p className="text-xs text-slate-500">Crop out unnecessary background</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary">straighten</span>
            <div>
              <p className="font-medium text-sm">Keep it flat</p>
              <p className="text-xs text-slate-500">Place receipt on a flat surface</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Scanner