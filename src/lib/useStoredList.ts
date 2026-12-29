import { useState } from 'react'

/** A list of numbers in localStorage. Lives until reload when storage is unavailable. */
export function useStoredList(key: string) {
  const [list, setList] = useState<number[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(saved) ? saved.filter((n) => typeof n === 'number') : []
    } catch {
      return []
    }
  })
  const toggle = (n: number) => {
    const next = list.includes(n) ? list.filter((x) => x !== n) : [...list, n]
    setList(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // private mode
    }
  }
  return [list, toggle] as const
}
