import { describe, it, expect } from 'vitest'
import { getStats, getUsers, formatCurrency, formatDate } from './api'

describe('API functions', () => {
  it('getStats returns expected shape', () => {
    const stats = getStats()
    expect(stats).toHaveProperty('users')
    expect(stats).toHaveProperty('revenue')
    expect(stats).toHaveProperty('orders')
    expect(stats).toHaveProperty('conversion')
  })

  it('getUsers returns array of users', () => {
    const users = getUsers()
    expect(Array.isArray(users)).toBe(true)
    expect(users.length).toBeGreaterThan(0)
    expect(users[0]).toHaveProperty('id')
    expect(users[0]).toHaveProperty('name')
    expect(users[0]).toHaveProperty('email')
  })

  it('formatCurrency formats correctly', () => {
    expect(formatCurrency(1234.56)).toBe('$1,234.56')
  })
})
