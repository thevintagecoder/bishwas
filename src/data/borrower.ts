/**
 * MOCK DATA — Rahima, the borrower persona. Every number here is hardcoded for the
 * prototype. Bishwas does not calculate anything in this mockup.
 */
import type { L } from '../i18n/LangContext'

export const rahima = {
  name: { bn: 'রহিমা খাতুন', en: 'Rahima Khatun' } as L,
  firstName: { bn: 'রহিমা', en: 'Rahima' } as L,
  business: { bn: 'চায়ের দোকান · শিবপুর, নরসিংদী', en: 'Tea stall · Shibpur, Narsingdi' } as L,
  phoneMasked: '017•• ••• 482',
}

export const passport = {
  score: 712,
  max: 900,
  /** pre-set gauge fill (712 / 900), stored, not computed */
  fill: 0.791,
  band: { bn: 'ভালো', en: 'Good' } as L,
  issued: { bn: '১ ডিসেম্বর ২০২৬', en: '1 Dec 2026' } as L,
  expires: { bn: '১ মার্চ ২০২৭', en: '1 Mar 2027' } as L,
  number: 'BSW-NRS-0712-26',
  monthsOfRecords: 14,
  currentLimit: 5000,
}

export const reasons: { tone: 'good' | 'improve'; text: L }[] = [
  {
    tone: 'good',
    text: {
      bn: '১৪ মাস ধরে প্রায় প্রতিদিন খাতা লিখেছেন, আর বিক্রির হিসাব মোবাইল ওয়ালেটের টাকার সাথে মেলে।',
      en: 'You kept your khata almost every day for 14 months, and your sales match the money in your mobile wallet.',
    },
  },
  {
    tone: 'good',
    text: {
      bn: 'বিদ্যুৎ বিল ১২ মাসের মধ্যে ১১ বার সময়মতো দিয়েছেন।',
      en: 'You paid your electricity bill on time 11 out of 12 months.',
    },
  },
  {
    tone: 'improve',
    text: {
      bn: 'অনেক বাকি বিক্রি এখনো ক্রেতা নিশ্চিত করেননি। ক্রেতাকে SMS-এ নিশ্চিত করতে বলুন।',
      en: 'Many of your baki (credit) sales are not yet confirmed by the customer. Ask customers to confirm by SMS.',
    },
  },
]

/** share of records by trust level, already stated as percentages */
export const trustBreakdown = [
  { level: 'high' as const, pct: 64, label: { bn: 'উচ্চ আস্থা', en: 'High trust' } as L, note: { bn: 'মোবাইল ওয়ালেট, বিদ্যুৎ বিল', en: 'Mobile wallet, electricity bills' } as L },
  { level: 'medium' as const, pct: 27, label: { bn: 'মাঝারি আস্থা', en: 'Medium trust' } as L, note: { bn: 'ক্রেতা নিশ্চিত করা খাতা', en: 'Customer-confirmed khata entries' } as L },
  { level: 'low' as const, pct: 9, label: { bn: 'কম আস্থা', en: 'Low trust' } as L, note: { bn: 'নিশ্চিত হয়নি এমন খাতা', en: 'Unconfirmed khata entries' } as L },
]

export const improveTips: { text: L; result: L }[] = [
  {
    text: { bn: 'আরও ২ মাস সময়মতো বিদ্যুৎ বিল দিন', en: 'Pay electricity on time for 2 more months' },
    result: { bn: 'সীমা বাড়তে পারে ৳৮,০০০ পর্যন্ত', en: 'limit up to ৳8,000' },
  },
  {
    text: { bn: 'বাকি বিক্রিতে ক্রেতাকে SMS নিশ্চিত করতে বলুন', en: 'Ask customers to confirm baki sales by SMS' },
    result: { bn: 'কম-আস্থার তথ্য কমবে', en: 'fewer low-trust records' },
  },
  {
    text: { bn: 'মোবাইল রিচার্জের হিসাব যুক্ত করুন', en: 'Link your mobile recharge history' },
    result: { bn: 'আরও প্রমাণ, স্কোর কমবে না', en: 'more proof, never a penalty' },
  },
]

export const homeToday = {
  total: 2350,
  sales: 1850,
  baki: 500,
  entries: 9,
}

export const homeTip: L = {
  bn: 'আজকের টিপস: বাকি দিলে ক্রেতার ফোন নম্বর লিখে রাখুন — তিনি SMS-এ নিশ্চিত করলে আপনার খাতা আরও বিশ্বাসযোগ্য হয়।',
  en: "Today's tip: when you give baki, add the customer's phone number. When they confirm by SMS, your khata becomes more trusted.",
}

export const shareTarget = {
  lender: { bn: 'আলোকিত গ্রামীণ উন্নয়ন সংস্থা (AGUS)', en: 'Alokito Grameen Unnayan Sangstha (AGUS)' } as L,
  expires: { bn: '৭ দিনের মধ্যে মেয়াদ শেষ', en: 'Expires in 7 days' } as L,
  code: 'BSW-SHR-4K9Q-712',
}
