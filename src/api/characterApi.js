import { API_URL } from '../config/constants'

// Searches characters by name. Returns [] when there are no results.
export async function searchCharacters(name, signal) {
  const res = await fetch(`${API_URL}?name=${encodeURIComponent(name)}`, { signal })
  if (res.status === 404) return []
  if (!res.ok) throw new Error('Error querying the API')
  const data = await res.json()
  return data.results
}
