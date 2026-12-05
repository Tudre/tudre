/// <reference lib="dom" />

export type Choice = 'static' | 'enhanced'

function choiceFromSearch(search: string): Choice | null {
  const params = new URLSearchParams(search)
  if (params.get('static') === '1') return 'static'
  if (params.get('enhanced') === '1') return 'enhanced'
  return null
}

export function decide(input: {
  search: string
  stored: Choice | null
  reducedMotion: boolean
  saveData: boolean
  match: () => boolean
}): Choice {
  const fromSearch = choiceFromSearch(input.search)
  if (fromSearch) return fromSearch
  if (input.stored === 'static' || input.stored === 'enhanced') return input.stored
  if (input.reducedMotion || input.saveData) return 'static'
  if (input.match()) return 'enhanced'
  return 'static'
}

export function preferenceToStore(search: string): Choice | null {
  return choiceFromSearch(search)
}
