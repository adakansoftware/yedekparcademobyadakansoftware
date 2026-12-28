import { z } from 'zod'

export const contact = z
  .object({
    ad: z
      .string()
      .trim()
      .min(2, 'Adınızı ve soyadınızı yazın.')
      .max(100, 'Ad en fazla 100 karakter olabilir.')
      .regex(/^[^\r\n]+$/, 'Geçerli bir ad yazın.'),
    telefon: z
      .string()
      .trim()
      .max(30, 'Telefon numarası çok uzun.')
      .transform((v) => v.replace(/[ ()-]/g, ''))
      .pipe(
        z
          .string()
          .regex(/^(?:(?:\+|00)?90|0)?[2345]\d{9}$/, 'Geçerli bir Türkiye telefon numarası yazın.'),
      )
      .transform((v) => '+90' + v.slice(-10)),
    eposta: z
      .string()
      .trim()
      .max(254, 'E-posta adresi çok uzun.')
      .pipe(z.email('Geçerli bir e-posta adresi yazın.').or(z.literal(''))),
    konu: z.string().trim().max(120, 'Konu en fazla 120 karakter olabilir.'),
    mesaj: z
      .string()
      .trim()
      .min(5, 'En az 5 karakterlik bir mesaj yazın.')
      .max(2000, 'Mesaj en fazla 2000 karakter olabilir.'),
    website: z.literal(''),
  })
  .strict()
export type Inquiry = z.output<typeof contact>
