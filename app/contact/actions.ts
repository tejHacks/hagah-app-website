'use server'

import { Resend } from 'resend'

export type FeedbackState = {
  ok: boolean
  message: string
}

const FEEDBACK_TO = 'olatjeu202@gmail.com'

export async function submitFeedback(
  _prev: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const type = String(formData.get('type') ?? 'feedback').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !message) {
    return { ok: false, message: 'Please fill in your name, email, and message.' }
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailValid) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.log('[v0] Missing RESEND_API_KEY — feedback not emailed:', { name, email, type })
    return {
      ok: false,
      message: 'Email is not configured yet. Please try again shortly.',
    }
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      // Uses Resend's shared onboarding sender so no domain setup is required.
      from: 'Hagah Feedback <onboarding@resend.dev>',
      to: [FEEDBACK_TO],
      replyTo: email,
      subject: `New Hagah ${type} from ${name}`,
      text: `Type: ${type}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    })

    if (error) {
      console.log('[v0] Resend error:', error)
      return { ok: false, message: 'Something went wrong sending your message. Please try again.' }
    }
  } catch (err) {
    console.log('[v0] Feedback send failed:', err)
    return { ok: false, message: 'Something went wrong sending your message. Please try again.' }
  }

  return {
    ok: true,
    message: 'Thank you! Your message has been received. We appreciate you sharing with us.',
  }
}
