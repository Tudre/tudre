import assert from 'node:assert/strict'
import { test } from 'node:test'
import { decide, preferenceToStore, type Choice } from './decide.ts'

function choose(
  over: Partial<{
    search: string
    stored: Choice | null
    reducedMotion: boolean
    saveData: boolean
    match: () => boolean
  }> = {},
): Choice {
  return decide({
    search: '',
    stored: null,
    reducedMotion: false,
    saveData: false,
    match: () => false,
    ...over,
  })
}

test('static=1 beats stored enhanced, reduced motion, save-data, and match true', () => {
  assert.equal(
    choose({
      search: '?static=1',
      stored: 'enhanced',
      reducedMotion: true,
      saveData: true,
      match: () => true,
    }),
    'static',
  )
})

test('static=1 beats enhanced=1 when both are in the query', () => {
  assert.equal(choose({ search: '?static=1&enhanced=1', match: () => true }), 'static')
  assert.equal(
    choose({
      search: '?enhanced=1&static=1',
      stored: 'enhanced',
      reducedMotion: true,
      saveData: true,
      match: () => true,
    }),
    'static',
  )
})

test('enhanced=1 beats stored static, reduced motion true, save-data true, and match false', () => {
  assert.equal(
    choose({
      search: '?enhanced=1',
      stored: 'static',
      reducedMotion: true,
      saveData: true,
      match: () => false,
    }),
    'enhanced',
  )
})

test('stored enhanced beats reduced motion, save-data, and match false', () => {
  assert.equal(
    choose({
      search: '',
      stored: 'enhanced',
      reducedMotion: true,
      saveData: true,
      match: () => false,
    }),
    'enhanced',
  )
})

test('stored static beats match true when there is no query flag', () => {
  assert.equal(choose({ stored: 'static', match: () => true }), 'static')
})

test('reduced motion with no query and no stored beats match true', () => {
  assert.equal(choose({ reducedMotion: true, match: () => true }), 'static')
})

test('save-data with no query and no stored beats match true', () => {
  assert.equal(choose({ saveData: true, match: () => true }), 'static')
})

test('no query, no stored, no limits, match true returns enhanced', () => {
  assert.equal(choose({ match: () => true }), 'enhanced')
})

test('no query, no stored, no limits, match false returns static', () => {
  assert.equal(choose({ match: () => false }), 'static')
})

test('query flags are recognized with or without a leading ?', () => {
  assert.equal(
    choose({ search: 'static=1', stored: 'enhanced', match: () => true }),
    'static',
  )
  assert.equal(
    choose({
      search: 'enhanced=1',
      stored: 'static',
      reducedMotion: true,
      saveData: true,
      match: () => false,
    }),
    'enhanced',
  )
})

test('match() is not called when an earlier rule decides', () => {
  const match = () => {
    throw new Error('match should not run')
  }
  assert.equal(choose({ search: '?static=1', match }), 'static')
  assert.equal(choose({ search: '?enhanced=1', match }), 'enhanced')
  assert.equal(choose({ stored: 'static', match }), 'static')
  assert.equal(choose({ stored: 'enhanced', match }), 'enhanced')
  assert.equal(choose({ reducedMotion: true, match }), 'static')
  assert.equal(choose({ saveData: true, match }), 'static')
})

test('preferenceToStore maps explicit query flags', () => {
  assert.equal(preferenceToStore('?static=1'), 'static')
  assert.equal(preferenceToStore('?enhanced=1'), 'enhanced')
  assert.equal(preferenceToStore('?static=1&enhanced=1'), 'static')
  assert.equal(preferenceToStore(''), null)
  assert.equal(preferenceToStore('static=1'), 'static')
  assert.equal(preferenceToStore('enhanced=1'), 'enhanced')
  assert.equal(preferenceToStore('static=1&enhanced=1'), 'static')
  assert.equal(preferenceToStore('?enhanced=1&static=1'), 'static')
  assert.equal(preferenceToStore('?other=1'), null)
})
