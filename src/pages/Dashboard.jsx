import { useEffect, useState } from 'react'
import BarChart from '../components/BarChart'
import { getStatusCounts } from '../api/characterApi'
import { MENU_OPTIONS } from '../model/menuOptions'

export default function Dashboard({ user, visits, onSelect, onLogout }) {
  const [statusCounts, setStatusCounts] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    getStatusCounts(controller.signal)
      .then(setStatusCounts)
      .catch((err) => {
        if (err.name !== 'AbortError') setError('Could not load the character data')
      })
    return () => controller.abort()
  }, [])

  const activity = MENU_OPTIONS.map((opt) => ({ label: opt.label, value: visits[opt.id] ?? 0 }))
  const hasActivity = activity.some((item) => item.value > 0)

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Hello, {user} 👋</h1>
        <button onClick={onLogout} className="text-sm font-medium text-red-600 hover:underline">
          Log out
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {MENU_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className="rounded-2xl bg-white p-6 text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="text-3xl">{opt.icon}</div>
            <div className="mt-2 text-lg font-semibold text-slate-800">{opt.label}</div>
            <div className="text-sm text-slate-500">{opt.desc}</div>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="mb-4 font-semibold text-slate-800">Characters by status</h2>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {!error && !statusCounts && <p className="text-sm text-slate-500">Loading...</p>}
          {statusCounts && <BarChart data={statusCounts} />}
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="mb-4 font-semibold text-slate-800">Screens opened this session</h2>
          {hasActivity ? (
            <BarChart data={activity} />
          ) : (
            <p className="text-sm text-slate-500">Open a screen above to see your activity.</p>
          )}
        </section>
      </div>
    </div>
  )
}
