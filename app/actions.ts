'use server'

import { services } from '@/lib/site-content'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
  errors?: Partial<Record<'name' | 'email' | 'phone' | 'interest' | 'message', string>>
}

const allowedInterests = new Set([...services.map((s) => s.title), 'Investment Opportunity', 'Other'])

export async function submitEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const read = (key: string) => {
    const v = formData.get(key)
    return typeof v === 'string' ? v.trim() : ''
  }
  const name = read('name')
  const email = read('email')
  const phone = read('phone')
  const interest = read('interest')
  const message = read('message')

  // Honeypot
  if (read('company_website')) return { status: 'success', message: 'Thank you. We will be in touch shortly.' }

  const errors: ContactState['errors'] = {}
  if (name.length < 2 || name.length > 100) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) errors.email = 'Please enter a valid email.'
  if (phone && !/^[+\d\s()-]{6,20}$/.test(phone)) errors.phone = 'Please enter a valid phone number.'
  if (!allowedInterests.has(interest)) errors.interest = 'Please choose an area of interest.'
  if (message.length < 10 || message.length > 2000) errors.message = 'Please share a few details (10–2000 characters).'

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Please review the highlighted fields.', errors }
  }

  // TODO: Connect an email provider (e.g. Resend) or CRM to deliver enquiries.
  console.log('[enquiry]', { name, email, phone, interest, length: message.length })

  return {
    status: 'success',
    message: `Thank you, ${name.split(' ')[0]}. Your enquiry has been received — we will be in touch shortly.`,
  }
}
