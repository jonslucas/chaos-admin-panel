// Mock API functions for admin panel

export function getStats() {
  return {
    users: 1234,
    revenue: 45678,
    orders: 892,
    conversion: 3.2
  }
}

export function getUsers() {
  return [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
    { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Editor' },
    { id: 4, name: 'David Brown', email: 'david@example.com', role: 'User' },
  ]
}

export function deleteUser(id) {
  console.log(`Deleting user ${id}`)
  return true
}

export function getSettings() {
  return {
    siteName: 'Admin Panel',
    darkMode: false,
    notifications: true,
    language: 'en'
  }
}

export function saveSettings(settings) {
  console.log('Saving settings:', settings)
  return true
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(date))
}
