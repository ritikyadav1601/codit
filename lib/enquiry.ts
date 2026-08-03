import emailjs from '@emailjs/browser'

export type EnquiryPayload = { fullName: string; email?: string; phone: string; course: string; message?: string }

const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_vyqr1tm',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_e1lckmo',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'eatWkBxTXUzgLOs48',
}

export async function submitEnquiry(payload: EnquiryPayload) {
  const { serviceId, templateId, publicKey } = emailJsConfig
  if (!serviceId || !templateId || !publicKey) throw new Error('EmailJS is not configured.')
  const email = payload.email?.trim() || 'schedule-request@codit.in'
  return emailjs.send(serviceId, templateId, {
    full_name: payload.fullName.trim(),
    email,
    reply_to: email,
    phone: payload.phone.trim(),
    course: payload.course,
    message: payload.message?.trim() || 'No message provided.',
  }, { publicKey })
}
