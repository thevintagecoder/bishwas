/** MOCK DATA — Proof of Reliability sources. Provider names are plain text only (no logos). */
import type { L } from '../i18n/LangContext'

export type LinkSource = {
  id: string
  name: L
  detail: L
  linked: boolean
  icon: 'wallet' | 'zap' | 'smartphone' | 'piggy' | 'flame' | 'wifi' | 'school'
}

export const linkSources: LinkSource[] = [
  { id: 'bkash', name: { bn: 'বিকাশ (bKash)', en: 'bKash' }, detail: { bn: '১৪ মাসের লেনদেন', en: '14 months of transactions' }, linked: true, icon: 'wallet' },
  { id: 'nagad', name: { bn: 'নগদ (Nagad)', en: 'Nagad' }, detail: { bn: 'যুক্ত করে স্কোর বাড়ান', en: 'Add to boost' }, linked: false, icon: 'wallet' },
  { id: 'elec', name: { bn: 'বিদ্যুৎ বিল', en: 'Electricity' }, detail: { bn: '১২ মাস · ১১ বার সময়মতো', en: '12 months · 11 on time' }, linked: true, icon: 'zap' },
  { id: 'recharge', name: { bn: 'মোবাইল রিচার্জ', en: 'Mobile recharge' }, detail: { bn: 'যুক্ত করে স্কোর বাড়ান', en: 'Add to boost' }, linked: false, icon: 'smartphone' },
  { id: 'savings', name: { bn: 'সঞ্চয় (সমিতি)', en: 'Savings (samity)' }, detail: { bn: 'প্রতি সপ্তাহে ৳১০০ · ৪০ সপ্তাহ', en: '৳100 / week · 40 weeks' }, linked: true, icon: 'piggy' },
  { id: 'gas', name: { bn: 'গ্যাস / পানি', en: 'Gas / Water' }, detail: { bn: 'যুক্ত করে স্কোর বাড়ান', en: 'Add to boost' }, linked: false, icon: 'flame' },
  { id: 'net', name: { bn: 'ব্রডব্যান্ড', en: 'Broadband' }, detail: { bn: 'যুক্ত করে স্কোর বাড়ান', en: 'Add to boost' }, linked: false, icon: 'wifi' },
  { id: 'school', name: { bn: 'স্কুলের বেতন', en: 'School fees' }, detail: { bn: 'মেয়ের স্কুল · ৮ মাস', en: "Daughter's school · 8 months" }, linked: true, icon: 'school' },
]
