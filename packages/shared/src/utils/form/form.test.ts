import { getFormErrorMessage } from '#shared/utils/form/form'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { expect } from 'vitest'

BddTest().given('getFormErrorMessage', () => {
  BddTest().when('the array is empty', () => {
    BddTest().then('it should return an empty string', () => {
      expect(getFormErrorMessage([])).toBe('')
    })
  })

  BddTest().when('every entry is undefined', () => {
    BddTest().then('it should return an empty string', () => {
      expect(getFormErrorMessage([undefined, undefined])).toBe('')
    })
  })

  BddTest().when('there is a single error message', () => {
    BddTest().then('it should return that message', () => {
      expect(getFormErrorMessage(['Champ requis'])).toBe('Champ requis')
    })
  })

  BddTest().when('there are several error messages', () => {
    BddTest().then('it should concatenate them with a space', () => {
      expect(getFormErrorMessage(['Erreur 1', 'Erreur 2'])).toBe('Erreur 1 Erreur 2')
    })
  })

  BddTest().when('the array mixes messages and undefined values', () => {
    BddTest().then('it should ignore undefined and preserve order', () => {
      expect(getFormErrorMessage(['Erreur 1', undefined, 'Erreur 2'])).toBe('Erreur 1 Erreur 2')
    })
  })

  BddTest().when('the array contains empty strings', () => {
    BddTest().then('it should filter them out', () => {
      expect(getFormErrorMessage(['', 'Erreur', ''])).toBe('Erreur')
    })
  })
})
