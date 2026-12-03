/**
 * MOCK DATA — applicants seen by a fictional MFI (Alokito Grameen Unnayan Sangstha).
 * Scores, coverage and flags are typed in by hand. No scoring logic exists in this repo.
 */
import type { L } from '../i18n/LangContext'
import type { Tone } from '../components/TrustBadge'

export type CrossCheck = { source: L; value: L; verdict: L; tone: Tone }
export type Flag = { tone: Tone; title: L; detail: L }
export type TimelineStep = { when: L; text: L; tone: Tone }

export type Applicant = {
  id: string
  name: L
  area: L
  business: L
  score: number
  fill: number
  band: L
  /** % of records that are high or medium trust */
  coverage: number
  trust: { high: number; medium: number; low: number }
  flagCount: number
  status: { label: L; tone: Tone }
  requested: number
  reasons: { tone: Tone; bn: string; en: string }[]
  crossChecks: CrossCheck[]
  flags: Flag[]
  timeline?: TimelineStep[]
  passportValid: boolean
  /** default decision preset shown on the detail page */
  preset?: 'approved' | 'review'
}

export const applicants: Applicant[] = [
  {
    id: 'rahima',
    name: { bn: 'রহিমা খাতুন', en: 'Rahima Khatun' },
    area: { bn: 'শিবপুর, নরসিংদী', en: 'Shibpur, Narsingdi' },
    business: { bn: 'চায়ের দোকান', en: 'Tea stall' },
    score: 712, fill: 0.791,
    band: { bn: 'ভালো', en: 'Good' },
    coverage: 91,
    trust: { high: 64, medium: 27, low: 9 },
    flagCount: 0,
    status: { label: { bn: 'অনুমোদনের সুপারিশ', en: 'Recommended' }, tone: 'good' },
    requested: 5000,
    reasons: [
      { tone: 'good', bn: '১৪ মাসের নিয়মিত খাতা, মোবাইল ওয়ালেটের আয়ের সাথে মেলে।', en: '14 months of regular khata that matches mobile-wallet income.' },
      { tone: 'good', bn: 'বিদ্যুৎ বিল ১২ মাসে ১১ বার সময়মতো।', en: 'Electricity paid on time 11 of 12 months.' },
      { tone: 'caution', bn: 'কিছু বাকি বিক্রি ক্রেতা এখনো নিশ্চিত করেননি।', en: 'Some baki sales are not yet confirmed by customers.' },
    ],
    crossChecks: [
      { source: { bn: 'খাতা (মাসিক বিক্রি)', en: 'Khata (monthly sales)' }, value: { bn: '৳৩৮,৫০০', en: '৳38,500' }, verdict: { bn: 'ভিত্তি', en: 'Baseline' }, tone: 'neutral' },
      { source: { bn: 'মোবাইল মানি (মাসিক আয়)', en: 'Mobile money (monthly in)' }, value: { bn: '৳৩৫,২০০', en: '৳35,200' }, verdict: { bn: 'মেলে (৯১%)', en: 'Consistent (91%)' }, tone: 'good' },
      { source: { bn: 'বিদ্যুৎ বিল', en: 'Electricity bills' }, value: { bn: '১২ মাসে ১১ বার সময়মতো', en: '11 of 12 on time' }, verdict: { bn: 'দোকান চালু আছে', en: 'Shop active' }, tone: 'good' },
    ],
    flags: [],
    passportValid: true,
    preset: 'approved',
  },
  {
    id: 'karim',
    name: { bn: 'করিম উদ্দিন', en: 'Karim Uddin' },
    area: { bn: 'বেলাব, নরসিংদী', en: 'Belabo, Narsingdi' },
    business: { bn: 'মোবাইল এক্সেসরিজ', en: 'Mobile accessories' },
    score: 430, fill: 0.478,
    band: { bn: 'ঝুঁকিপূর্ণ', en: 'High risk' },
    coverage: 38,
    trust: { high: 21, medium: 17, low: 62 },
    flagCount: 2,
    status: { label: { bn: 'সন্দেহজনক তথ্য', en: 'Flagged: possible fake records' }, tone: 'risk' },
    requested: 20000,
    reasons: [
      { tone: 'risk', bn: 'এক রাতে ৳৫০,০০০ বিক্রি লেখা হয়েছে।', en: '৳50,000 of sales were logged in one night.' },
      { tone: 'risk', bn: 'খাতার বিক্রি মোবাইল মানির আয়ের সাথে মেলে না।', en: 'Khata sales do not match mobile-money income.' },
      { tone: 'caution', bn: 'কোনো বিল বা সঞ্চয়ের তথ্য যুক্ত নেই।', en: 'No bills or savings linked.' },
    ],
    crossChecks: [
      { source: { bn: 'খাতা (মাসিক বিক্রি)', en: 'Khata (monthly sales)' }, value: { bn: '৳১,৮৫,০০০', en: '৳1,85,000' }, verdict: { bn: 'ভিত্তি', en: 'Baseline' }, tone: 'neutral' },
      { source: { bn: 'মোবাইল মানি (মাসিক আয়)', en: 'Mobile money (monthly in)' }, value: { bn: '৳২২,৪০০', en: '৳22,400' }, verdict: { bn: 'মেলে না (১২%)', en: 'Mismatch (12%)' }, tone: 'risk' },
      { source: { bn: 'বিদ্যুৎ বিল', en: 'Electricity bills' }, value: { bn: 'যুক্ত নেই', en: 'Not linked' }, verdict: { bn: 'যাচাই হয়নি', en: 'Unverified' }, tone: 'caution' },
    ],
    flags: [
      {
        tone: 'risk',
        title: { bn: 'এক রাতে অস্বাভাবিক এন্ট্রি', en: 'Burst of entries in one night' },
        detail: { bn: '২৮ নভেম্বর রাত ১১টা–২টার মধ্যে ৬৪টি এন্ট্রি, মোট ৳৫০,০০০।', en: '64 entries totalling ৳50,000 logged between 11 pm and 2 am on 28 Nov.' },
      },
      {
        tone: 'risk',
        title: { bn: 'আয়ের অমিল', en: 'Income mismatch' },
        detail: { bn: 'খাতা মোবাইল মানির আয়ের চেয়ে ৮ গুণ বেশি দেখায়।', en: 'Khata shows about 8× more than mobile-money income.' },
      },
    ],
    passportValid: true,
  },
  {
    id: 'jamal',
    name: { bn: 'জামাল হোসেন', en: 'Jamal Hossain' },
    area: { bn: 'রায়পুরা, নরসিংদী', en: 'Raipura, Narsingdi' },
    business: { bn: 'রিকশা মেরামত', en: 'Rickshaw repair' },
    score: 598, fill: 0.664,
    band: { bn: 'মাঝারি', en: 'Fair' },
    coverage: 72,
    trust: { high: 46, medium: 26, low: 28 },
    flagCount: 1,
    status: { label: { bn: 'দ্বিতীয় দেখা → মানুষের যাচাই', en: 'Second Look → human review' }, tone: 'caution' },
    requested: 6000,
    reasons: [
      { tone: 'good', bn: '১২ মাস সময়মতো বিদ্যুৎ বিল (দ্বিতীয় দেখায় যুক্ত)।', en: '12 months of on-time electricity (added in Second Look).' },
      { tone: 'caution', bn: 'খাতার এন্ট্রি অনিয়মিত, কিছু সপ্তাহ ফাঁকা।', en: 'Khata entries are irregular; some weeks are empty.' },
      { tone: 'good', bn: 'সমিতি নেতা জামিন দিয়েছেন।', en: 'Samity leader has vouched for him.' },
    ],
    crossChecks: [
      { source: { bn: 'খাতা (মাসিক বিক্রি)', en: 'Khata (monthly sales)' }, value: { bn: '৳২৪,০০০', en: '৳24,000' }, verdict: { bn: 'ভিত্তি', en: 'Baseline' }, tone: 'neutral' },
      { source: { bn: 'মোবাইল মানি (মাসিক আয়)', en: 'Mobile money (monthly in)' }, value: { bn: '৳১৯,৮০০', en: '৳19,800' }, verdict: { bn: 'আংশিক মেলে (৮২%)', en: 'Partly consistent (82%)' }, tone: 'caution' },
      { source: { bn: 'বিদ্যুৎ বিল', en: 'Electricity bills' }, value: { bn: '১২ মাসে ১২ বার সময়মতো', en: '12 of 12 on time' }, verdict: { bn: 'দোকান চালু আছে', en: 'Shop active' }, tone: 'good' },
    ],
    flags: [
      {
        tone: 'caution',
        title: { bn: 'কিছু বিক্রির তথ্য যাচাই করা যায়নি', en: "Some sales records couldn't be verified" },
        detail: { bn: 'হাতে লেখা খাতা থেকে তোলা; ক্রেতা নিশ্চিতকরণ নেই।', en: 'Copied from a paper khata; no customer confirmations.' },
      },
    ],
    timeline: [
      { when: { bn: '২৬ নভেম্বর', en: '26 Nov' }, text: { bn: 'স্বয়ংক্রিয় যাচাইয়ে চিহ্নিত: অগোছালো খাতা', en: 'Flagged by automatic checks: messy records' }, tone: 'risk' },
      { when: { bn: '২৯ নভেম্বর', en: '29 Nov' }, text: { bn: 'দ্বিতীয় দেখা: ১২ মাসের সময়মতো বিদ্যুৎ বিল যুক্ত', en: 'Second Look: 12 months on-time electricity added' }, tone: 'caution' },
      { when: { bn: '২৯ নভেম্বর', en: '29 Nov' }, text: { bn: 'সমিতি নেতার জামিন যুক্ত', en: 'Samity leader vouch added' }, tone: 'good' },
      { when: { bn: '৩০ নভেম্বর', en: '30 Nov' }, text: { bn: 'মানুষের যাচাইয়ে পাঠানো হয়েছে', en: 'Sent to human review' }, tone: 'caution' },
    ],
    passportValid: true,
    preset: 'review',
  },
  {
    id: 'shirin',
    name: { bn: 'শিরিন আক্তার', en: 'Shirin Akter' },
    area: { bn: 'মনোহরদী, নরসিংদী', en: 'Monohardi, Narsingdi' },
    business: { bn: 'সেলাই', en: 'Tailoring' },
    score: 668, fill: 0.742,
    band: { bn: 'ভালো', en: 'Good' },
    coverage: 86,
    trust: { high: 58, medium: 28, low: 14 },
    flagCount: 0,
    status: { label: { bn: 'অনুমোদনের সুপারিশ', en: 'Recommended' }, tone: 'good' },
    requested: 4000,
    reasons: [
      { tone: 'good', bn: 'নিয়মিত সঞ্চয়, ৪৮ সপ্তাহ।', en: 'Regular savings for 48 weeks.' },
      { tone: 'good', bn: 'মোবাইল মানির আয় খাতার সাথে মেলে।', en: 'Mobile-money income matches the khata.' },
      { tone: 'caution', bn: 'খাতার ইতিহাস ৮ মাসের।', en: 'Only 8 months of khata history.' },
    ],
    crossChecks: [
      { source: { bn: 'খাতা (মাসিক বিক্রি)', en: 'Khata (monthly sales)' }, value: { bn: '৳২১,০০০', en: '৳21,000' }, verdict: { bn: 'ভিত্তি', en: 'Baseline' }, tone: 'neutral' },
      { source: { bn: 'মোবাইল মানি (মাসিক আয়)', en: 'Mobile money (monthly in)' }, value: { bn: '৳১৯,৬০০', en: '৳19,600' }, verdict: { bn: 'মেলে (৯৩%)', en: 'Consistent (93%)' }, tone: 'good' },
      { source: { bn: 'বিদ্যুৎ বিল', en: 'Electricity bills' }, value: { bn: 'যুক্ত নেই', en: 'Not linked' }, verdict: { bn: 'প্রয়োজন নেই', en: 'Optional' }, tone: 'neutral' },
    ],
    flags: [],
    passportValid: true,
  },
  {
    id: 'moyna',
    name: { bn: 'ময়না বেগম', en: 'Moyna Begum' },
    area: { bn: 'পলাশ, নরসিংদী', en: 'Palash, Narsingdi' },
    business: { bn: 'সবজির ভ্যান', en: 'Vegetable cart' },
    score: 641, fill: 0.712,
    band: { bn: 'ভালো', en: 'Good' },
    coverage: 80,
    trust: { high: 49, medium: 31, low: 20 },
    flagCount: 0,
    status: { label: { bn: 'অপেক্ষমাণ', en: 'Pending' }, tone: 'neutral' },
    requested: 3000,
    reasons: [
      { tone: 'good', bn: 'প্রথম ঋণ ৳৩,০০০ সময়মতো শোধ করেছেন।', en: 'Repaid a first loan of ৳3,000 on time.' },
      { tone: 'good', bn: 'সাথী সার্কেলের সদস্য, ১০ সপ্তাহ টানা সময়মতো।', en: 'Shathi Circle member, 10 weeks on time in a row.' },
      { tone: 'caution', bn: 'বেশিরভাগ বিক্রি নগদে, ওয়ালেটে কম।', en: 'Most sales are cash, little in the wallet.' },
    ],
    crossChecks: [
      { source: { bn: 'খাতা (মাসিক বিক্রি)', en: 'Khata (monthly sales)' }, value: { bn: '৳১৬,৫০০', en: '৳16,500' }, verdict: { bn: 'ভিত্তি', en: 'Baseline' }, tone: 'neutral' },
      { source: { bn: 'মোবাইল মানি (মাসিক আয়)', en: 'Mobile money (monthly in)' }, value: { bn: '৳৯,৯০০', en: '৳9,900' }, verdict: { bn: 'আংশিক (নগদ বেশি)', en: 'Partial (mostly cash)' }, tone: 'caution' },
      { source: { bn: 'বিদ্যুৎ বিল', en: 'Electricity bills' }, value: { bn: 'প্রযোজ্য নয়', en: 'Not applicable' }, verdict: { bn: 'প্রয়োজন নেই', en: 'Optional' }, tone: 'neutral' },
    ],
    flags: [],
    passportValid: true,
  },
]

export const lenderOrg = {
  name: { bn: 'আলোকিত গ্রামীণ উন্নয়ন সংস্থা', en: 'Alokito Grameen Unnayan Sangstha' } as L,
  short: 'AGUS',
  branch: { bn: 'নরসিংদী শাখা', en: 'Narsingdi branch' } as L,
  officer: { bn: 'মাঠকর্মী: তানিয়া রহমান', en: 'Field officer: Tania Rahman' } as L,
}

export const applicantsSummary = [
  { label: { bn: 'নতুন আবেদন', en: 'New applications' } as L, value: '24' },
  { label: { bn: 'অনুমোদনের সুপারিশ', en: 'Recommended' } as L, value: '15' },
  { label: { bn: 'মানুষের যাচাই', en: 'In human review' } as L, value: '6' },
  { label: { bn: 'সন্দেহজনক', en: 'Flagged as suspicious' } as L, value: '3' },
]
