import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid phone number').max(15),
  product: z.string().min(1, 'Please select a product'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export type ContactFormData = z.infer<typeof contactSchema>

export const productLabels: Record<string, string> = {
  domestic: 'Amar Solar Water Heaters',
  industrial: 'Amar Solar Water Heating Systems',
  both: 'Both Products',
  other: 'Other / General Inquiry',
}
