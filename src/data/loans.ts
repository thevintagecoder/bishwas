/** MOCK DATA — loan offers from two FICTIONAL lenders. Bishwas itself never lends or holds money. */
import type { L } from '../i18n/LangContext'

export const normalOffers = [
  {
    id: 'agus',
    lender: { bn: 'আলোকিত গ্রামীণ উন্নয়ন সংস্থা', en: 'Alokito Grameen Unnayan Sangstha' } as L,
    amount: 5000,
    fee: 280,
    total: 5280,
    term: { bn: '৪ মাস · মাসে ৳১,৩২০', en: '4 months · ৳1,320 / month' } as L,
    recommended: true,
  },
  {
    id: 'nodir',
    lender: { bn: 'নদীর ধারা ক্ষুদ্রঋণ', en: 'Nodir Dhara Microcredit' } as L,
    amount: 3000,
    fee: 180,
    total: 3180,
    term: { bn: '৩ মাস · মাসে ৳১,০৬০', en: '3 months · ৳1,060 / month' } as L,
    recommended: false,
  },
]

export const murabahaOffers = [
  {
    id: 'barakah',
    lender: { bn: 'বারাকাহ সমিতি ফাইন্যান্স', en: 'Barakah Samity Finance' } as L,
    stock: 10000,
    total: 10600,
    months: 6,
    summary: {
      bn: 'আমরা আপনার দোকানের জন্য ৳১০,০০০-এর মাল কিনে দিই; আপনি ৬ মাসে ৳১০,৬০০ পরিশোধ করবেন। নির্দিষ্ট দাম, কোনো সুদ নেই; দেরির জরিমানা দান করা হয়।',
      en: 'We buy ৳10,000 of shop stock for you; you pay ৳10,600 over 6 months; fixed price, no interest; late fees go to charity.',
    } as L,
    note: { bn: 'শাপলা সাথী সার্কেলের জামিনে', en: 'Backed by your Shapla Shathi Circle' } as L,
  },
  {
    id: 'agus-s',
    lender: { bn: 'আলোকিত গ্রামীণ উন্নয়ন সংস্থা · শরিয়াহ শাখা', en: 'Alokito Grameen Unnayan Sangstha · Shariah window' } as L,
    stock: 5000,
    total: 5300,
    months: 4,
    summary: {
      bn: 'আমরা ৳৫,০০০-এর চা-পাতা, চিনি ও দুধ কিনে দিই; আপনি ৪ মাসে ৳৫,৩০০ দেবেন। দাম আগেই ঠিক, পরে বাড়বে না।',
      en: 'We buy ৳5,000 of tea leaves, sugar and milk for you; you pay ৳5,300 over 4 months. The price is fixed up front and never grows.',
    } as L,
    note: { bn: 'আপনার নিজের পাসপোর্টে', en: 'On your own passport' } as L,
  },
]

export const ladder = [
  { amount: 3000, status: 'done' as const, label: { bn: 'পরিশোধ হয়েছে ✓', en: 'Repaid ✓' } as L },
  { amount: 5000, status: 'current' as const, label: { bn: 'এখন পাওয়া যাবে', en: 'Available now' } as L },
  { amount: 8000, status: 'locked' as const, label: { bn: 'সময়মতো পরিশোধে খুলবে', en: 'Unlocks with on-time repayment' } as L },
]

export const payoutNote: L = {
  bn: 'টাকা সরাসরি ঋণদাতা থেকে আপনার নিজের মোবাইল ওয়ালেটে যায়। বিশ্বাস টাকা রাখে না, ঋণও দেয় না।',
  en: 'Money goes straight from the lender to your own mobile wallet. Bishwas never holds money or gives loans.',
}
