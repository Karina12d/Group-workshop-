import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Screen from '../components/Screen'
import { formSchema, GENDERS, INTERESTS, MAJORS, FORM_DEFAULTS } from '../model/formSchema'
import { inputClass } from '../styles/classes'

export default function FormScreen({ onBack }) {
  const [sent, setSent] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: FORM_DEFAULTS,
  })

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 600)) // simulates a backend request
    setSent(data)
    reset()
  }

  const Err = ({ name }) => errors[name] && <p className="mt-1 text-sm text-red-600">{errors[name].message}</p>

  return (
    <Screen title="Form" onBack={onBack}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">Name</label>
            <input {...register('name')} className={inputClass} />
            <Err name="name" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">Email</label>
            <input {...register('email')} className={inputClass} />
            <Err name="email" />
          </div>
        </div>

        {/* Radio buttons */}
        <div>
          <p className="mb-1 text-sm font-medium text-slate-600">Gender</p>
          <div className="flex gap-4">
            {GENDERS.map((g) => (
              <label key={g} className="flex items-center gap-2 capitalize">
                <input type="radio" value={g} {...register('gender')} /> {g}
              </label>
            ))}
          </div>
          <Err name="gender" />
        </div>

        {/* Dropdown */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Major</label>
          <select {...register('major')} className={inputClass}>
            <option value="">-- Select --</option>
            {MAJORS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <Err name="major" />
        </div>

        {/* Multiple checkboxes */}
        <div>
          <p className="mb-1 text-sm font-medium text-slate-600">Interests</p>
          <div className="flex flex-wrap gap-4">
            {INTERESTS.map((i) => (
              <label key={i} className="flex items-center gap-2">
                <input type="checkbox" value={i} {...register('interests')} /> {i}
              </label>
            ))}
          </div>
          <Err name="interests" />
        </div>

        {/* TextArea */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Comment</label>
          <textarea rows={4} {...register('comment')} className={inputClass} />
          <Err name="comment" />
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('terms')} /> I accept the terms
          </label>
          <Err name="terms" />
        </div>

        <div className="flex justify-end">
          <button
            disabled={isSubmitting}
            className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>

      {sent && (
        <pre className="mt-6 overflow-auto rounded-xl bg-slate-900 p-4 text-sm text-green-300">
          {JSON.stringify(sent, null, 2)}
        </pre>
      )}
    </Screen>
  )
}
