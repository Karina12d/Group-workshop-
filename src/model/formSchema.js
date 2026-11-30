import { z } from 'zod'

// Form validation schema (Zod)
export const formSchema = z.object({
  name: z.string().min(3, 'Minimum 3 characters'),
  email: z.string().email('Invalid email'),
  gender: z.enum(['male', 'female', 'other'], { message: 'Select an option' }),
  major: z.string().min(1, 'Select a major'),
  interests: z.array(z.string()).min(1, 'Choose at least one interest'),
  comment: z.string().max(200, 'Maximum 200 characters').optional(),
  terms: z.literal(true, { message: 'You must accept the terms' }),
})

export const GENDERS = ['male', 'female', 'other']
export const INTERESTS = ['Frontend', 'Backend', 'Mobile', 'AI']
export const MAJORS = [
  { value: 'computer-science', label: 'Computer Science' },
  { value: 'information-systems', label: 'Information Systems' },
  { value: 'software', label: 'Software Engineering' },
]

export const FORM_DEFAULTS = {
  name: '', email: '', major: '', interests: [], comment: '', terms: false,
}
