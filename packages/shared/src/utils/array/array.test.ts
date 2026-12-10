import { areArraysEqual } from '#shared/utils/array/array'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { expect } from 'vitest'

BddTest().given('areArraysEqual', () => {
  BddTest().when('the two arrays are identical', () => {
    BddTest().then('it should return true', () => {
      expect(areArraysEqual([1, 2, 3], [1, 2, 3])).toBe(true)
    })
  })

  BddTest().when('the arrays have the same elements in a different order', () => {
    BddTest().then('it should return false', () => {
      expect(areArraysEqual([1, 2, 3], [3, 2, 1])).toBe(false)
    })
  })

  BddTest().when('the arrays have different lengths', () => {
    BddTest().then('it should return false', () => {
      expect(areArraysEqual([1, 2, 3], [1, 2])).toBe(false)
      expect(areArraysEqual([1, 2], [1, 2, 3])).toBe(false)
    })
  })

  BddTest().when('both arrays are empty', () => {
    BddTest().then('it should return true', () => {
      expect(areArraysEqual([], [])).toBe(true)
    })
  })

  BddTest().when('only one array is empty', () => {
    BddTest().then('it should return false', () => {
      expect(areArraysEqual([1], [])).toBe(false)
    })
  })

  BddTest().when('undefined values are at the same positions', () => {
    BddTest().then('it should return true', () => {
      expect(areArraysEqual(['a', undefined, 'b'], ['a', undefined, 'b'])).toBe(true)
    })
  })

  BddTest().when('undefined values are at different positions', () => {
    BddTest().then('it should return false', () => {
      expect(areArraysEqual(['a', undefined, 'b'], ['a', 'b', undefined])).toBe(false)
    })
  })

  BddTest().when('comparing the same array reference', () => {
    BddTest().then('it should return true', () => {
      const arr = [1, 2, 3]
      expect(areArraysEqual(arr, arr)).toBe(true)
    })
  })

  BddTest().when('comparing objects', () => {
    BddTest().then('it should use strict (reference) equality', () => {
      const obj = { id: 1 }
      expect(areArraysEqual([obj], [obj])).toBe(true)
      expect(areArraysEqual([{ id: 1 }], [{ id: 1 }])).toBe(false)
    })
  })
})
