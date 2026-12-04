/**
 * MOCK DATA — the document tiers that set a borrower's loan limit (pilot settings, from the pitch deck).
 * Limits are typed-in text, not calculated. Provider names are plain text only (no logos).
 */
import type { L } from '../i18n/LangContext'

export type DocTag = 'required' | 'self' | 'ifAvailable' | 'optional'
export type DocIcon = 'zap' | 'flame' | 'stethoscope' | 'notebook' | 'wallet' | 'file' | 'store' | 'truck' | 'piggy'

export type DocSource = {
  id: string
  icon: DocIcon
  name: L
  detail: L
  /** Rahima's state for this source */
  state: 'linked' | 'add'
  to?: string
}

export type DocTier = {
  id: string
  name: L
  tag: DocTag
  gives: L
  howUsed: L
  limit: L
  /** true when the limit cell is a ceiling (bold in the table), false when it is "needed for every loan" */
  unlocks: boolean
  sdg?: string
  sources: DocSource[]
}

export const docTags: Record<DocTag, L> = {
  required: { bn: 'আবশ্যক', en: 'Required' },
  self: { bn: 'নিজে লিখবেন', en: 'Self-declared' },
  ifAvailable: { bn: 'থাকলে', en: 'If available' },
  optional: { bn: 'ঐচ্ছিক', en: 'Optional' },
}

export const docTiers: DocTier[] = [
  {
    id: 'utility',
    name: { bn: 'ইউটিলিটি বিল', en: 'Utility bills' },
    tag: 'required',
    gives: { bn: '১২ মাসের গ্যাস, বিদ্যুৎ ও পানির বিল। নিজের নামে বিল নেই? বাড়িওয়ালার কাছ থেকে কপি।', en: '12 months of gas, electricity and water bills. No bills? Copies from the landlord.' },
    howUsed: { bn: 'নিয়মিত পরিশোধ দেখায়। অবৈধ সংযোগ ধরা পড়ে ও বাদ দেওয়া হয় (SDG ১২.২)।', en: 'Shows steady payment. Illegal connections are flagged and removed (SDG 12.2).' },
    limit: { bn: 'প্রতিটি ঋণে লাগবে', en: 'Needed for every loan' },
    unlocks: false,
    sdg: '12.2',
    sources: [
      { id: 'elec', icon: 'zap', name: { bn: 'বিদ্যুৎ বিল', en: 'Electricity' }, detail: { bn: '১২ মাস · ১১ বার সময়মতো', en: '12 months · 11 on time' }, state: 'linked' },
      { id: 'gas', icon: 'flame', name: { bn: 'গ্যাস ও পানি', en: 'Gas & water' }, detail: { bn: 'বাড়িওয়ালার কপি · ১২ মাস', en: "Landlord's copies · 12 months" }, state: 'linked' },
    ],
  },
  {
    id: 'medical',
    name: { bn: 'চিকিৎসা খরচ', en: 'Medical costs' },
    tag: 'required',
    gives: { bn: 'পরিবারের সদস্যদের সাম্প্রতিক চিকিৎসা বিল বা প্রেসক্রিপশন, আপনার সম্মতিতে।', en: 'Recent medical bills or prescriptions for household members, shared with consent.' },
    howUsed: { bn: 'চিকিৎসা খরচ থাকলে নিরাপদ মাসিক কিস্তি কমানো হয়, যাতে ঋণ বোঝা না হয় (SDG ৩.৮)।', en: 'Health costs lower the safe monthly instalment, so a loan never becomes a burden (SDG 3.8).' },
    limit: { bn: 'প্রতিটি ঋণে লাগবে', en: 'Needed for every loan' },
    unlocks: false,
    sdg: '3.8',
    sources: [
      { id: 'med', icon: 'stethoscope', name: { bn: 'প্রেসক্রিপশন ও ক্লিনিক বিল', en: 'Prescriptions & clinic bills' }, detail: { bn: 'মায়ের ডায়াবেটিসের ওষুধ · মাসে ৳৯০০', en: "Mother's diabetes medicine · ৳900 / month" }, state: 'linked' },
    ],
  },
  {
    id: 'expenses',
    name: { bn: 'দৈনন্দিন খরচ', en: 'Daily expenses' },
    tag: 'self',
    gives: { bn: 'কোনো কাগজ লাগবে না। অ্যাপেই লিখে দেবেন।', en: 'No papers needed. The borrower fills them in on the app.' },
    howUsed: { bn: 'বিশ্বাসে লেখা হয়, তারপর বিল ও মোবাইল ওয়ালেটের তথ্যের সাথে মিলিয়ে দেখা হয়।', en: 'Taken on Bishwas, then checked against bills and mobile-wallet data.' },
    limit: { bn: '১-২ নম্বরের সাথে: ৳৫,০০০ পর্যন্ত', en: 'With rows 1–2: up to ৳5,000' },
    unlocks: true,
    sources: [
      { id: 'khata', icon: 'notebook', name: { bn: 'হালখাতা', en: 'Halkhata' }, detail: { bn: '১৪ মাস · প্রায় প্রতিদিন', en: '14 months · almost daily' }, state: 'linked', to: '/app/khata' },
    ],
  },
  {
    id: 'mfs',
    name: { bn: 'মোবাইল ওয়ালেটের ইতিহাস', en: 'Mobile-wallet (MFS) history' },
    tag: 'ifAvailable',
    gives: { bn: 'বিকাশ বা নগদে কত ঘন ঘন লেনদেন হয়। অ্যাকাউন্ট নেই? খুলতে সাহায্য করি।', en: 'Transaction frequency on bKash or Nagad. No account? We help open one.' },
    howUsed: { bn: 'টাকা আসা-যাওয়ার আসল চিত্র দেখায়।', en: 'Shows real cash flow in and out.' },
    limit: { bn: '৳১০,০০০ পর্যন্ত', en: 'Up to ৳10,000' },
    unlocks: true,
    sources: [
      { id: 'bkash', icon: 'wallet', name: { bn: 'বিকাশ (bKash)', en: 'bKash' }, detail: { bn: '১৪ মাসের লেনদেন', en: '14 months of transactions' }, state: 'linked' },
      { id: 'nagad', icon: 'wallet', name: { bn: 'নগদ (Nagad)', en: 'Nagad' }, detail: { bn: 'থাকলে যুক্ত করুন', en: 'Add if you use it' }, state: 'add' },
    ],
  },
  {
    id: 'other',
    name: { bn: 'অন্যান্য কাগজ', en: 'Other documents' },
    tag: 'optional',
    gives: { bn: 'ট্রেড লাইসেন্স, দোকান ভাড়ার রসিদ, পাইকারের চালান, সঞ্চয়ের হিসাব।', en: 'Trade licence, shop rent receipts, supplier invoices, savings records.' },
    howUsed: { bn: 'বড় ঋণের জন্য আয়ের বাড়তি প্রমাণ।', en: 'Adds income evidence for larger loans.' },
    limit: { bn: '৳২০,০০০ পর্যন্ত', en: 'Up to ৳20,000' },
    unlocks: true,
    sources: [
      { id: 'savings', icon: 'piggy', name: { bn: 'সঞ্চয় (সমিতি)', en: 'Savings (samity)' }, detail: { bn: 'প্রতি সপ্তাহে ৳১০০ · ৪০ সপ্তাহ', en: '৳100 / week · 40 weeks' }, state: 'linked' },
      { id: 'licence', icon: 'file', name: { bn: 'ট্রেড লাইসেন্স', en: 'Trade licence' }, detail: { bn: 'ইউনিয়ন পরিষদের কাগজ', en: 'From the union parishad' }, state: 'add' },
      { id: 'rent', icon: 'store', name: { bn: 'দোকান ভাড়ার রসিদ', en: 'Shop rent receipts' }, detail: { bn: 'ছবি তুলে দিন', en: 'Take a photo' }, state: 'add' },
      { id: 'invoice', icon: 'truck', name: { bn: 'পাইকারের চালান', en: 'Supplier invoices' }, detail: { bn: 'চা-পাতা ও চিনির রসিদ', en: 'Tea and sugar receipts' }, state: 'add' },
    ],
  },
]

/** Rahima's position, typed in (not derived from the tiers above). */
export const rahimaDocs = {
  ceiling: 10000,
  currentStep: 5000,
  nextCeiling: 20000,
}

export const docsFootnote = {
  rule: { bn: 'কাগজ ঠিক করে আপনার সর্বোচ্চ সীমা। সময়মতো শোধ করে আপনি সেই সীমা পর্যন্ত উঠবেন।', en: 'Documents set your maximum. On-time repayment moves you up to it.' } as L,
  ruleLender: { bn: 'কাগজ সর্বোচ্চ সীমা ঠিক করে; সময়মতো শোধের রেকর্ডে ঋণগ্রহীতা সেই সীমা পর্যন্ত ধাপে ধাপে ওঠেন।', en: 'Documents set the maximum; on-time repayment moves the borrower up to it, one step at a time.' } as L,
  top: { bn: '৳৫০,০০০-এর জন্য পাঁচটিই লাগবে, সাথে আগের ঋণ সময়মতো শোধের রেকর্ড। শেষ সিদ্ধান্ত সবসময় অংশীদার ঋণদাতার।', en: '৳50,000 needs all five, plus on-time repayment of earlier loans. The partner lender always makes the final call.' } as L,
  fifty: { bn: '৳৫০,০০০-এর জন্য পাঁচটিই লাগবে, সাথে আগের ঋণ সময়মতো শোধের রেকর্ড।', en: '৳50,000 needs all five, plus on-time repayment of earlier loans.' } as L,
  pilot: { bn: 'এই সীমাগুলো পাইলটের জন্য; প্রতিটি ঋণদাতা বদলাতে পারেন।', en: 'Limits shown are pilot settings and can be tuned per lender.' } as L,
}

/** Lender view: per-applicant document checklist, one row per tier, in the same order as docTiers. */
export type DocCheckState = 'verified' | 'pending' | 'missing' | 'flagged'
export const applicantDocs: Record<string, { state: DocCheckState; note: L }[]> = {
  rahima: [
    { state: 'verified', note: { bn: 'বিদ্যুৎ ১১/১২ সময়মতো; গ্যাস-পানি বাড়িওয়ালার কপি', en: 'Electricity 11/12 on time; gas & water via landlord copies' } },
    { state: 'verified', note: { bn: 'মাসে ৳৯০০ ওষুধ; কিস্তি সেই অনুযায়ী কমানো', en: '৳900 / month medicine; instalment sized to fit' } },
    { state: 'verified', note: { bn: '১৪ মাসের খাতা, বিলের সাথে মেলে', en: '14 months of khata, matches bills' } },
    { state: 'verified', note: { bn: 'বিকাশ ১৪ মাস · ৯১% মেলে', en: 'bKash 14 months · 91% consistent' } },
    { state: 'pending', note: { bn: 'শুধু সঞ্চয়; লাইসেন্স বাকি', en: 'Savings only; licence not yet added' } },
  ],
  karim: [
    { state: 'missing', note: { bn: 'কোনো বিল যুক্ত নেই · প্রতিটি ঋণে আবশ্যক', en: 'No bills linked · required for every loan' } },
    { state: 'missing', note: { bn: 'দেওয়া হয়নি', en: 'Not provided' } },
    { state: 'flagged', note: { bn: 'এক রাতে ৳৫০,০০০ লেখা · ওয়ালেটের সাথে মেলে না', en: '৳50,000 logged in one night · does not match wallet' } },
    { state: 'flagged', note: { bn: 'ওয়ালেটে খাতার মাত্র ১২%', en: 'Wallet shows only 12% of khata' } },
    { state: 'missing', note: { bn: 'নেই', en: 'None' } },
  ],
  jamal: [
    { state: 'verified', note: { bn: 'বিদ্যুৎ ১২/১২ সময়মতো (দ্বিতীয় দেখায় যুক্ত)', en: 'Electricity 12/12 on time (added in Second Look)' } },
    { state: 'verified', note: { bn: 'প্রেসক্রিপশন দেওয়া হয়েছে', en: 'Prescriptions shared' } },
    { state: 'pending', note: { bn: 'অগোছালো খাতা · দ্বিতীয় দেখায় নতুন প্রমাণ', en: 'Messy khata · new proof sent via Second Look' } },
    { state: 'pending', note: { bn: 'ওয়ালেট আংশিক মেলে (৮২%)', en: 'Wallet partly consistent (82%)' } },
    { state: 'missing', note: { bn: 'এখনো নেই', en: 'None yet' } },
  ],
}
