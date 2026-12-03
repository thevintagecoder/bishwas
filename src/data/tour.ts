/** The guided demo tour: a fixed list of prepared screens shown in order. */
import type { L } from '../i18n/LangContext'

export const tourSteps: { path: string; title: L }[] = [
  { path: '/', title: { bn: 'বিশ্বাস কী', en: 'What Bishwas is' } },
  { path: '/app/khata?voice=1', title: { bn: 'রহিমা ভয়েসে বিক্রি লেখেন', en: 'Rahima logs a sale by voice' } },
  { path: '/app/passport', title: { bn: 'তাঁর ক্রেডিট পাসপোর্ট', en: 'Her Credit Passport' } },
  { path: '/app/passport?share=1', title: { bn: 'QR দিয়ে ঋণদাতার সাথে শেয়ার', en: 'Sharing it with a lender by QR' } },
  { path: '/lender/applicants', title: { bn: 'ঋণদাতার ড্যাশবোর্ড', en: 'The lender dashboard' } },
  { path: '/lender/applicants/rahima', title: { bn: 'রহিমা: অনুমোদিত', en: 'Rahima: approved' } },
  { path: '/lender/applicants/karim', title: { bn: 'করিম: ভুয়া তথ্য ধরা পড়ল', en: 'Karim: fake records caught' } },
  { path: '/lender/applicants/jamal', title: { bn: 'জামাল: দ্বিতীয় দেখায় পার', en: 'Jamal: passes the Second Look' } },
  { path: '/app/circle', title: { bn: 'সাথী সার্কেলের সহায়তা', en: 'Shathi Circle support card' } },
  { path: '/app/loans?mode=shariah', title: { bn: 'শরিয়াহ মুরাবাহা অফার', en: 'Shariah Murabaha offer' } },
]
