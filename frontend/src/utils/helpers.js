export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

export const formatNumber = (number) => {
  return new Intl.NumberFormat('en-US').format(number)
}

export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date))
}

export const formatShortDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(date))
}

export const formatTime = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date))
}

export const calculatePoints = (amount, category, tier) => {
  const categoryMultipliers = {
    'Utility': 2,
    'Grocery': 1.5,
    'Dining': 1.2,
    'Transport': 1.3,
    'Shopping': 1,
    'Entertainment': 1.1,
    'Other': 1
  }

  const tierMultipliers = {
    'Silver': 1,
    'Gold': 1.2,
    'Platinum': 1.5,
    'Pro': 2
  }

  const multiplier = (categoryMultipliers[category] || 1) * (tierMultipliers[tier] || 1)
  const points = Math.floor(amount * 10 * multiplier)
  const credits = points / 10

  return { points, credits, multiplier }
}

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substr(0, maxLength) + '...'
}

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}