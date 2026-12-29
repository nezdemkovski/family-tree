import { useState } from 'react'

/** A list of strings in localStorage. Lives until reload when storage is unavailable. */
export function useStoredList(key: string) {
  const [list, setList] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : []
    } catch {
      return []
    }
  })
  const toggle = (item: string) => {
    const next = list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
    setList(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // private mode
    }
  }
  return [list, toggle] as const
}
