import Screen from '../components/Screen'

// 👉 This screen is being built by my teammate.
// Receives the `onBack` prop to return to the menu.
export default function Calculator({ onBack }) {
  return (
    <Screen title="Calculator" onBack={onBack}>
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        The calculator goes here (pending merge).
      </div>
    </Screen>
  )
}
