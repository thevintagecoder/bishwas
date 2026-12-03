/** MOCK DATA — Rahima's Shathi Circle (5 members, 2-2-1 loan unlock). */
import type { L } from '../i18n/LangContext'
import type { RingMember } from '../components/CircleRing'

export const circle = {
  name: { bn: 'শাপলা সাথী সার্কেল', en: 'Shapla Shathi Circle' } as L,
  village: { bn: 'শিবপুর, নরসিংদী', en: 'Shibpur, Narsingdi' } as L,
  streakWeeks: 14,
  /** stitches drawn on the ring = on-time weeks (out of a 24-week cycle) */
  cycleWeeks: 24,
  fund: 1400,
  weeklyContribution: 20,
}

export const circleMembers: (RingMember & { fullName: L; role: L; status: L })[] = [
  { id: 'rahima', initials: 'র', name: 'Rahima', fullName: { bn: 'রহিমা (আপনি)', en: 'Rahima (you)' }, role: { bn: 'চায়ের দোকান', en: 'Tea stall' }, loan: 'received', vouched: true, status: { bn: 'ঋণ পেয়েছেন', en: 'Loan received' } },
  { id: 'salma', initials: 'স', name: 'Salma', fullName: { bn: 'সালমা', en: 'Salma' }, role: { bn: 'সেলাই', en: 'Tailoring' }, loan: 'received', vouched: true, needsSupport: true, status: { bn: 'ঋণ পেয়েছেন', en: 'Loan received' } },
  { id: 'nasima', initials: 'না', name: 'Nasima', fullName: { bn: 'নাসিমা', en: 'Nasima' }, role: { bn: 'হাঁস-মুরগি', en: 'Poultry' }, loan: 'next', vouched: true, status: { bn: 'পরের পালা', en: 'Next in line' } },
  { id: 'parul', initials: 'পা', name: 'Parul', fullName: { bn: 'পারুল', en: 'Parul' }, role: { bn: 'সবজি বিক্রি', en: 'Vegetable seller' }, loan: 'next', vouched: true, status: { bn: 'পরের পালা', en: 'Next in line' } },
  { id: 'fatema', initials: 'ফা', name: 'Fatema', fullName: { bn: 'ফাতেমা', en: 'Fatema' }, role: { bn: 'মুদি দোকান', en: 'Grocery shop' }, loan: 'waiting', vouched: false, status: { bn: 'শেষ পালা', en: 'Last turn' } },
]

export const supportCard = {
  title: { bn: 'সালমার এই সপ্তাহে একটু সাহায্য লাগতে পারে', en: 'Salma may need support this week' } as L,
  body: {
    bn: 'তাঁর বিক্রি গত ২ সপ্তাহ কম ছিল। কিস্তি ৳৪৫০। কীভাবে পাশে থাকতে চান?',
    en: 'Her sales were lower for the last 2 weeks. Her instalment is ৳450. How would the circle like to help?',
  } as L,
  options: [
    { id: 'fund', label: { bn: 'সার্কেল ফান্ড থেকে দিন', en: 'Cover from Circle Fund' } as L, done: { bn: 'সার্কেল ফান্ড থেকে ৳৪৫০ দেওয়ার প্রস্তাব সবাইকে পাঠানো হয়েছে।', en: 'A proposal to cover ৳450 from the Circle Fund was sent to the circle.' } as L },
    { id: 'ext', label: { bn: 'সময় বাড়ানোর অনুরোধ', en: 'Ask for extension' } as L, done: { bn: 'মাঠকর্মীর কাছে ১ সপ্তাহ সময় বাড়ানোর অনুরোধ পাঠানো হয়েছে।', en: 'A 1-week extension request was sent to the field officer.' } as L },
    { id: 'check', label: { bn: 'খোঁজ নিন', en: 'Check on her' } as L, done: { bn: 'সালমাকে একটি ছোট বার্তা পাঠানো হয়েছে: "সব ঠিক আছে তো?"', en: 'A short note was sent to Salma: "Is everything alright?"' } as L },
  ],
  privacy: { bn: 'এটি শুধু আপনার সার্কেল ও মাঠকর্মী দেখতে পান।', en: 'Only your circle and field officer see this.' } as L,
}
