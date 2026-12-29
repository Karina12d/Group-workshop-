// Simple horizontal bar chart. data: [{ label, value }]
export default function BarChart({ data }) {
  const max = Math.max(...data.map((item) => item.value), 1)

  return (
    <ul className="space-y-3">
      {data.map(({ label, value }) => (
        <li key={label} title={`${label}: ${value}`} className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-2 text-sm">
          <span className="text-slate-600">{label}</span>
          <span className="h-4 border-l border-slate-300">
            <span className="block h-full rounded-r bg-indigo-600" style={{ width: `${(value / max) * 100}%` }} />
          </span>
          <span className="text-right font-medium tabular-nums text-slate-800">{value}</span>
        </li>
      ))}
    </ul>
  )
}
