import { describe, it, expect } from 'vitest'
import { calculate } from '../utils/calculate'

describe('calculate', () => {
  it('adds', () => expect(calculate(2, 3, '+')).toBe('5'))
  it('subtracts', () => expect(calculate(5, 8, '-')).toBe('-3'))
  it('multiplies', () => expect(calculate(4, 3, '×')).toBe('12'))
  it('divides', () => expect(calculate(10, 4, '÷')).toBe('2.5'))
  it('division by zero returns Error', () => expect(calculate(5, 0, '÷')).toBe('Error'))
  it('0.1 + 0.2 = 0.3', () => expect(calculate(0.1, 0.2, '+')).toBe('0.3'))
})
