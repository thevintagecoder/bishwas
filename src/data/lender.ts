/** MOCK DATA — lender dashboard: circles, early warnings and fairness monitoring. */
import type { L } from '../i18n/LangContext'
import type { Tone } from '../components/TrustBadge'

export const lenderCircles: {
  id: string
  name: L
  village: L
  members: number
  health: { label: L; tone: Tone }
  streak: number
  fund: number
  note: L
  suspicious?: boolean
}[] = [
  { id: 'shapla', name: { bn: 'শাপলা সাথী সার্কেল', en: 'Shapla Circle' }, village: { bn: 'শিবপুর', en: 'Shibpur' }, members: 5, health: { label: { bn: 'সুস্থ', en: 'Healthy' }, tone: 'good' }, streak: 14, fund: 1400, note: { bn: '১ জন সদস্যের এই সপ্তাহে সাহায্য লাগতে পারে; সার্কেল নিজেই সামলাচ্ছে।', en: '1 member may need support this week; the circle is handling it.' } },
  { id: 'meghna', name: { bn: 'মেঘনা সাথী সার্কেল', en: 'Meghna Circle' }, village: { bn: 'রায়পুরা', en: 'Raipura' }, members: 5, health: { label: { bn: 'সুস্থ', en: 'Healthy' }, tone: 'good' }, streak: 22, fund: 2200, note: { bn: '৩য় ঋণ চক্রে উঠেছে।', en: 'Moved up to the 3rd loan round.' } },
  { id: 'jamuna', name: { bn: 'যমুনা সাথী সার্কেল', en: 'Jamuna Circle' }, village: { bn: 'পলাশ', en: 'Palash' }, members: 5, health: { label: { bn: 'নজর দিন', en: 'Watch' }, tone: 'caution' }, streak: 3, fund: 600, note: { bn: '২ জন সদস্যের কিস্তি দেরিতে; মাঠ পরিদর্শন প্রস্তাবিত।', en: '2 members paid late; a field visit is suggested.' } },
  { id: 'padma7', name: { bn: 'পদ্মা-৭ সার্কেল', en: 'Padma-7 Circle' }, village: { bn: 'বেলাব', en: 'Belabo' }, members: 5, health: { label: { bn: 'সন্দেহজনক সার্কেল', en: 'Suspicious circle' }, tone: 'risk' }, streak: 9, fund: 900, note: { bn: 'সদস্যরা বেশিরভাগ একই টাকা একে অপরকে পাঠান — আসল ব্যবসার লেনদেন কম।', en: 'Members mostly send the same money to each other — little real business income.' }, suspicious: true },
]

export const warnings: { id: string; name: L; area: L; drop: string; weeks: L; detail: L; action: L; tone: Tone }[] = [
  { id: 'w1', name: { bn: 'সালমা বেগম', en: 'Salma Begum' }, area: { bn: 'শিবপুর', en: 'Shibpur' }, drop: '−38%', weeks: { bn: '২ সপ্তাহ', en: '2 weeks' }, detail: { bn: 'সেলাইয়ের অর্ডার কমেছে; সার্কেল সহায়তা চলছে।', en: 'Fewer tailoring orders; circle support under way.' }, action: { bn: 'কিস্তি পুনর্নির্ধারণ', en: 'Reschedule instalment' }, tone: 'caution' },
  { id: 'w2', name: { bn: 'আবুল কালাম', en: 'Abul Kalam' }, area: { bn: 'বেলাব', en: 'Belabo' }, drop: '−52%', weeks: { bn: '৪ সপ্তাহ', en: '4 weeks' }, detail: { bn: 'মোবাইল মানির আয় হঠাৎ কমেছে; দোকান বন্ধ থাকতে পারে।', en: 'Mobile-money income fell sharply; the shop may be closed.' }, action: { bn: 'মাঠ পরিদর্শন', en: 'Field visit' }, tone: 'risk' },
  { id: 'w3', name: { bn: 'নূরজাহান', en: 'Nurjahan' }, area: { bn: 'মনোহরদী', en: 'Monohardi' }, drop: '−24%', weeks: { bn: '৩ সপ্তাহ', en: '3 weeks' }, detail: { bn: 'বন্যার পর বিক্রি কম; মৌসুমি।', en: 'Sales down after flooding; seasonal.' }, action: { bn: 'কিস্তি পুনর্নির্ধারণ', en: 'Reschedule instalment' }, tone: 'caution' },
  { id: 'w4', name: { bn: 'মিজানুর রহমান', en: 'Mizanur Rahman' }, area: { bn: 'রায়পুরা', en: 'Raipura' }, drop: '−19%', weeks: { bn: '২ সপ্তাহ', en: '2 weeks' }, detail: { bn: 'বিদ্যুৎ বিল দেরিতে; বিক্রি সামান্য কম।', en: 'Electricity bill late; sales slightly lower.' }, action: { bn: 'ফোনে খোঁজ নিন', en: 'Phone check-in' }, tone: 'caution' },
]

export const fairness = {
  byGender: [
    { label: { bn: 'নারী', en: 'Women' } as L, value: 68 },
    { label: { bn: 'পুরুষ', en: 'Men' } as L, value: 66 },
  ],
  byDistrict: [
    { label: { bn: 'নরসিংদী', en: 'Narsingdi' } as L, value: 67 },
    { label: { bn: 'কুড়িগ্রাম', en: 'Kurigram' } as L, value: 61 },
    { label: { bn: 'সুনামগঞ্জ', en: 'Sunamganj' } as L, value: 63 },
    { label: { bn: 'বগুড়া', en: 'Bogura' } as L, value: 69 },
    { label: { bn: 'খুলনা', en: 'Khulna' } as L, value: 65 },
  ],
  threshold: 10,
  period: { bn: 'সেপ্টেম্বর–নভেম্বর ২০২৬ · ১,২৪০টি আবেদন (নমুনা)', en: 'Sep–Nov 2026 · 1,240 applications (mock)' } as L,
  alert: {
    bn: 'কুড়িগ্রামে অনুমোদনের হার সবচেয়ে কম (৬১%) — সর্বোচ্চ জেলার চেয়ে ৮ পয়েন্ট কম, সীমার নিচে। তবু পর্যালোচনায় রাখা হয়েছে।',
    en: 'Kurigram has the lowest approval rate (61%) — 8 points below the highest district, under the alert line. Kept under review anyway.',
  } as L,
}
