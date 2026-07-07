import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { contactSchema, productLabels } from '@/app/lib/schemas'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid form data', issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set')
      return NextResponse.json(
        { error: 'Email service is not configured' },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    const { name, email, phone, product, message } = parsed.data
    const toAddress = process.env.CONTACT_TO_EMAIL ?? 'morbi_solar@yahoo.com'
    const fromAddress =
      process.env.CONTACT_FROM_EMAIL ?? 'Amar Energy Website <onboarding@resend.dev>'

    const text = [
      `New website inquiry from ${name}`,
      ``,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Product Interest: ${productLabels[product] ?? product}`,
      ``,
      `Message:`,
      message,
    ].join('\n')

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject: `New Website Inquiry from ${name}`,
      text,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
          <h2 style="color: #0f172a;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748b; width: 140px;"><strong>Name</strong></td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Email</strong></td>
              <td style="padding: 8px 0;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Phone</strong></td>
              <td style="padding: 8px 0;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Product Interest</strong></td>
              <td style="padding: 8px 0;">${productLabels[product] ?? product}</td>
            </tr>
          </table>
          <p style="color: #64748b; margin-top: 16px;"><strong>Message:</strong></p>
          <p style="white-space: pre-line; background: #f8fafc; padding: 12px 16px; border-radius: 8px;">${message}</p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 502 })
    }

    return NextResponse.json({ success: true, id: data?.id })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
