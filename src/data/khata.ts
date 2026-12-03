/** MOCK DATA — Rahima's digital halkhata. Totals are written in, not summed. */
import type { L } from '../i18n/LangContext'
import type { TrustLevel } from '../components/TrustBadge'

export type KhataEntry = {
  id: string
  time: string
  item: L
  amount: number
  type: 'sale' | 'baki' | 'expense'
  trust: TrustLevel
  trustNote: L
  customer?: L
  smsConfirmed?: boolean
}

export const khataEntries: KhataEntry[] = [
  { id: 'k1', time: '07:40', item: { bn: 'চা ও বিস্কুট', en: 'Tea & biscuits' }, amount: 420, type: 'sale', trust: 'high', trustNote: { bn: 'মোবাইল ওয়ালেটে মিলেছে', en: 'Matched mobile wallet' } },
  {
    id: 'k2', time: '09:15', item: { bn: 'চিনি ২ কেজি (বাকি)', en: 'Sugar 2 kg (baki)' }, amount: 260, type: 'baki', trust: 'medium',
    trustNote: { bn: 'ক্রেতা নিশ্চিত করেছেন', en: 'Customer confirmed' }, customer: { bn: 'রহিম', en: 'Rahim' }, smsConfirmed: true,
  },
  { id: 'k3', time: '11:30', item: { bn: 'পান ও সুপারি', en: 'Paan & betel nut' }, amount: 180, type: 'sale', trust: 'high', trustNote: { bn: 'মোবাইল ওয়ালেটে মিলেছে', en: 'Matched mobile wallet' } },
  { id: 'k4', time: '13:05', item: { bn: 'চাল ৫ কেজি', en: 'Rice 5 kg' }, amount: 500, type: 'sale', trust: 'medium', trustNote: { bn: 'ভয়েস এন্ট্রি · নগদ', en: 'Voice entry · cash' } },
  {
    id: 'k5', time: '15:20', item: { bn: 'ডিম ১ ডজন (বাকি)', en: 'Eggs, 1 dozen (baki)' }, amount: 240, type: 'baki', trust: 'low',
    trustNote: { bn: 'নিশ্চিত হয়নি', en: 'Unconfirmed' }, customer: { bn: 'আকলিমা', en: 'Aklima' },
  },
  { id: 'k6', time: '17:45', item: { bn: 'সন্ধ্যার চা বিক্রি', en: 'Evening tea sales' }, amount: 750, type: 'sale', trust: 'medium', trustNote: { bn: 'আংশিক ওয়ালেটে মিলেছে', en: 'Partly matched wallet' } },
]

export const khataSummary = {
  dateLabel: { bn: 'আজ · ৩ ডিসেম্বর ২০২৬', en: 'Today · 3 Dec 2026' } as L,
  sales: 1850,
  baki: 500,
  total: 2350,
}

export const voiceDemo = {
  spoken: 'আজকে ৫০০ টাকার চাল বিক্রি করলাম',
  spokenEn: 'Today I sold rice for 500 taka',
  parsed: {
    item: { bn: 'চাল', en: 'Rice' } as L,
    amount: 500,
    type: { bn: 'বিক্রি', en: 'Sale' } as L,
  },
}

export const bakiSms = {
  to: { bn: 'রহিম', en: 'Rahim' } as L,
  message: { bn: 'রহিমের কাছে SMS নিশ্চিতকরণ পাঠানো হয়েছে — নিশ্চিত ✓', en: 'SMS confirmation sent to Rahim — confirmed ✓' } as L,
}
