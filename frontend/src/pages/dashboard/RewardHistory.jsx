import { useState, useEffect } from 'react'
import { rewardService } from '../../services/rewardService'
import { userService } from '../../services/userService'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import PropertyCard from '../../components/common/PropertyCard'
import { formatDate, formatNumber } from '../../utils/helpers'
import toast from 'react-hot-toast'

const RewardHistory = () => {
  const [transactions, setTransactions] = useState([])
  const [availableRewards, setAvailableRewards] = useState([])
  const [totalPoints, setTotalPoints] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showConvertModal, setShowConvertModal] = useState(false)
  const [pointsToConvert, setPointsToConvert] = useState(0)
  const [converting, setConverting] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [pointsRes, rewardsRes] = await Promise.all([
        rewardService.getPointsHistory(),
        rewardService.getAvailableRewards()
      ])
      setTransactions(pointsRes.data.transactions)
      setTotalPoints(pointsRes.data.totalPoints)
      setAvailableRewards(rewardsRes.data.properties)
    } catch (error) {
      toast.error('Failed to load rewards data')
    } finally {
      setLoading(false)
    }
  }

  const handleConvertPoints = async () => {
    if (pointsToConvert < 100) {
      toast.error('Minimum conversion is 100 points')
      return
    }
    if (pointsToConvert > totalPoints) {
      toast.error('Insufficient points')
      return
    }

    setConverting(true)
    try {
      await rewardService.convertPointsToCredits(pointsToConvert)
      toast.success('Points converted successfully!')
      setShowConvertModal(false)
      loadData()
    } catch (error) {
      toast.error('Failed to convert points')
    } finally {
      setConverting(false)
    }
  }

  const columns = [
    {
      header: 'Date',
      accessor: 'createdAt',
      render: (date) => formatDate(date)
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (desc, row) => (
        <div>
          <p className="font-medium">{desc}</p>
          <p className="text-xs text-slate-500">{row.type.replace(/_/g, ' ')}</p>
        </div>
      )
    },
    {
      header: 'Points',
      accessor: 'amount',
      render: (amount) => (
        <span className={`font-bold ${amount > 0 ? 'text-primary' : 'text-red-500'}`}>
          {amount > 0 ? '+' : ''}{formatNumber(amount)}
        </span>
      )
    },
    {
      header: 'Balance',
      accessor: 'balance',
      render: (balance) => (
        <span className="font-medium">{formatNumber(balance?.after)}</span>
      )
    }
  ]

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
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reward Points</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Track your points and convert them to property credits
          </p>
        </div>
        <Button
          onClick={() => setShowConvertModal(true)}
          icon="swap_horiz"
          disabled={totalPoints < 100}
        >
          Convert Points
        </Button>
      </div>

      <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 mb-2">Available Balance</p>
            <p className="text-5xl font-bold">{formatNumber(totalPoints)} <span className="text-xl">pts</span></p>
          </div>
          <div className="text-right">
            <p className="text-white/80 mb-2">Est. Credit Value</p>
            <p className="text-3xl font-bold">${(totalPoints / 10).toFixed(2)}</p>
          </div>
        </div>
        <div className="mt-6 h-2 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white w-3/4 rounded-full"></div>
        </div>
      </div>

      {availableRewards.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-6">Properties You Can Afford</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {availableRewards.map(property => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden">
        <div className="p-6 border-b border-border-light dark:border-border-dark">
          <h2 className="text-lg font-bold">Points History</h2>
        </div>

        {transactions.length > 0 ? (
          <Table columns={columns} data={transactions} />
        ) : (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">
              stars
            </span>
            <p className="text-slate-500">No points history yet</p>
          </div>
        )}
      </div>

      {/* Convert Points Modal */}
      {showConvertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white dark:bg-card-dark rounded-3xl max-w-md w-full p-8">
            <h3 className="text-2xl font-bold mb-4">Convert Points to Credits</h3>
            <p className="text-slate-500 mb-6">
              Conversion rate: 10 points = 1 credit (${(pointsToConvert / 10).toFixed(2)})
            </p>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Points to convert</label>
              <input
                type="number"
                min="100"
                max={totalPoints}
                step="10"
                value={pointsToConvert}
                onChange={(e) => setPointsToConvert(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <p className="text-xs text-slate-500 mt-2">Max: {formatNumber(totalPoints)} points</p>
            </div>

            <div className="flex gap-4">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowConvertModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                fullWidth
                loading={converting}
                onClick={handleConvertPoints}
              >
                Convert
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RewardHistory