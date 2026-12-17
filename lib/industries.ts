import { SERVICE_GROUPS, type Service } from './services'

/**
 * Philadelphia industry pages (/philadelphia/[slug]). Each industry picks
 * services from lib/services.ts by exact name and says what that service looks
 * like for them, so every page is specific without a second service list.
 *
 * Same copy rules as the rest of the site: no prices, no results numbers, no
 * testimonials, no speed or earnings claims, proof stays unnamed.
 */

export type Industry = {
  slug: string
  /** Used in titles: "for Philadelphia {audience}". */
  audience: string
  label: string
  h1: string
  lede: string
  pains: [title: string, body: string][]
  fits: { service: string; how: string }[]
  faqs: [q: string, a: string][]
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'home-services',
    audience: 'Home Service Businesses',
    label: 'HVAC, plumbing, electrical, roofing and cleaning',
    h1: 'Book the job while you are still on the last one.',
    lede: 'When you are on a ladder or under a sink, the phone keeps ringing and the next customer calls someone else. We answer, capture the job, follow up and collect the reviews, so your crew can stay on the work.',
    pains: [
      ['Missed calls are missed jobs', 'A caller with a leak or no heat rarely leaves a voicemail. They call the next company on the list.'],
      ['Reviews decide who gets the call', 'Homeowners compare stars before they dial. Happy customers forget to leave one unless someone asks.'],
      ['Quotes go cold', 'Estimates sent and never followed up are work you already did for free.'],
    ],
    fits: [
      { service: 'AI phone receptionist', how: 'Answers day and night, asks the questions you would ask (what is wrong, where, how urgent) and texts you a clean job summary.' },
      { service: 'Missed-call text-back and lead follow-up', how: 'Every missed call gets a text back in minutes, and every estimate gets a polite follow-up until the customer decides.' },
      { service: 'Review management', how: 'A review request goes out when the job is marked done, so your best work turns into stars.' },
      { service: 'Local SEO and Google Business Profile', how: 'Service-area pages for the neighborhoods and towns you cover, so you show up for "plumber near me".' },
      { service: 'Billing and payment reminders', how: 'Invoices go out from the truck and reminders chase open balances, so you stop calling about money.' },
    ],
    faqs: [
      ['Can it handle emergency calls differently?', 'Yes. We set rules with you for what counts as urgent and how you want to hear about it, and everything else gets a normal summary.'],
      ['Will it work with my scheduling or dispatch software?', 'Usually. We start from what you use today and connect to it where we can, or send summaries by text and email where we cannot.'],
    ],
  },
  {
    slug: 'auto',
    audience: 'Auto Repair, Towing and Detailing Shops',
    label: 'Auto repair, towing, body shops and detailing',
    h1: 'Your hands are under a car. Your phone still gets answered.',
    lede: 'Shops lose work to the phone they cannot pick up. We answer calls, capture the vehicle and the problem, keep customers updated and ask for reviews, so the bay keeps moving.',
    pains: [
      ['The phone rings mid-job', 'Every time you stop to answer, a job slows down. Every time you do not, a customer may go elsewhere.'],
      ['"Is my car ready?" calls', 'Status calls eat the day. A simple update text answers most of them before they are made.'],
      ['Reviews and repeat visits', 'Customers come back to the shop they remember. A review request and a service reminder keep you top of mind.'],
    ],
    fits: [
      { service: 'AI phone receptionist', how: 'Captures year, make, model, the problem and where the car is, then sends you the summary.' },
      { service: 'Online booking and reminders', how: 'Customers book drop-off times themselves and get reminders, so fewer slots sit empty.' },
      { service: 'Review management', how: 'A review request goes out after pickup, and you hear right away if someone left unhappy.' },
      { service: 'Email newsletter', how: 'Seasonal reminders for oil changes, inspections and tires bring past customers back.' },
      { service: 'Website design and care', how: 'A fast site with your services, hours and a big call button that works on a phone at the side of the road.' },
    ],
    faqs: [
      ['Can it quote prices on the phone?', 'Only the way you want it to. We can give your standard ranges, or have it collect details and leave pricing to you.'],
      ['Do you work with towing companies?', 'Yes. The receptionist can ask safety-first questions, capture the pickup location and vehicle, and send dispatch a summary.'],
    ],
  },
  {
    slug: 'salons-barbers',
    audience: 'Salons, Barbershops and Spas',
    label: 'Salons, barbershops, nail studios, spas and med spas',
    h1: 'Fill the chair without picking up the phone.',
    lede: 'You cannot answer the phone with scissors in your hand. We handle booking, reminders, reviews and rebooking, so your chair stays full and your clients keep coming back.',
    pains: [
      ['No-shows cost real money', 'An empty slot cannot be sold twice. Reminders and easy rescheduling cut down on gaps.'],
      ['Booking by phone and DM', 'Appointment requests come in from every direction, often while you are with a client.'],
      ['Clients drift away', 'Without a nudge, a regular every six weeks becomes a regular every three months, or somewhere else.'],
    ],
    fits: [
      { service: 'Online booking and reminders', how: 'Clients book themselves, get reminders, and can reschedule without calling you.' },
      { service: 'AI phone receptionist', how: 'Answers calls while you work, books or moves appointments, and answers the usual questions about services and hours.' },
      { service: 'Review management', how: 'A thank-you and review request after each visit, so new clients see what your regulars already know.' },
      { service: 'Social media and short video', how: 'Your work posted and scheduled for you, so your page stays active between appointments.' },
      { service: 'Email newsletter', how: 'Rebooking nudges, open-slot alerts and seasonal offers to past clients.' },
    ],
    faqs: [
      ['I already use a booking app. Do I have to switch?', 'No. We build around the booking tool you already use and only suggest a change if it is holding you back.'],
      ['Can it handle walk-in questions like wait times?', 'It can answer the questions you set it up to answer, and take a message for anything else.'],
    ],
  },
  {
    slug: 'restaurants',
    audience: 'Restaurants, Cafes and Caterers',
    label: 'Restaurants, cafes, bakeries, food trucks and caterers',
    h1: 'Keep the line moving and the phone answered.',
    lede: 'During a rush nobody has time for the phone, the inbox or the review sites. We answer the common questions, take catering inquiries, keep your listings right and bring regulars back.',
    pains: [
      ['The phone rings during the rush', 'Hours, parking, "do you have gluten-free": the same questions, at the worst time.'],
      ['Catering leads slip', 'Big orders come in by phone, email and DM, and the slow follow-up loses them.'],
      ['Listings and reviews drift', 'Wrong hours on Google and unanswered reviews quietly send people somewhere else.'],
    ],
    fits: [
      { service: 'AI phone receptionist', how: 'Answers hours, menu and directions questions, and takes catering and large-order details for you to confirm.' },
      { service: 'Local SEO and Google Business Profile', how: 'Your hours, menu, photos and holiday changes kept current where people actually look.' },
      { service: 'Review management', how: 'Replies drafted for every review, and a heads-up when someone has a bad night.' },
      { service: 'Social media and short video', how: 'Specials and behind-the-scenes posts made and scheduled for you.' },
      { service: 'Email newsletter', how: 'Events, specials and seasonal menus sent to your regulars.' },
    ],
    faqs: [
      ['Can it take orders?', 'It can capture catering and large-order details for your team to confirm. For everyday ordering we connect to the ordering system you already use.'],
      ['Will it sound like a robot to my customers?', 'It speaks naturally and tells callers it is an assistant. You decide what it handles and when it hands off to a person.'],
    ],
  },
  {
    slug: 'property-management',
    audience: 'Property Managers and Landlords',
    label: 'Property managers, landlords and real estate teams',
    h1: 'Tenants, owners and showings, handled.',
    lede: 'Maintenance calls at night, rent reminders, showing requests and owner updates pile up fast. We build the phone answering, portals and reminders that keep your properties running without you on call.',
    pains: [
      ['Maintenance calls at all hours', 'A leak at 11 PM needs the right response. A light bulb can wait until morning.'],
      ['Chasing rent', 'Reminders and follow-ups by hand take time and strain the relationship.'],
      ['Showing requests and leads', 'Prospective tenants want an answer today, not when you get back to your inbox.'],
    ],
    fits: [
      { service: 'AI phone receptionist', how: 'Takes maintenance requests, sorts urgent from routine by your rules, and sends you or your contractor a summary.' },
      { service: 'Billing and payment reminders', how: 'Rent reminders go out on schedule and follow up on late balances politely and consistently.' },
      { service: 'Custom apps and portals', how: 'A simple tenant or owner portal for requests, documents and updates, built around how you manage today.' },
      { service: 'Missed-call text-back and lead follow-up', how: 'Every showing inquiry gets an answer and a next step, even after hours.' },
      { service: 'Website design and care', how: 'A listings site with current vacancies and an easy way to apply or book a showing.' },
    ],
    faqs: [
      ['Can it tell an emergency from a routine request?', 'Yes, by the rules you set: what counts as urgent, who gets called, and what waits for business hours.'],
      ['Do you build for small portfolios?', 'Yes. We build for owners and small teams who do not want enterprise software.'],
    ],
  },
  {
    slug: 'medical-dental',
    audience: 'Medical, Dental and Therapy Practices',
    label: 'Dental, chiropractic, physical therapy and private practices',
    h1: 'Answer every patient call. Lighten the front desk.',
    lede: 'Front desks juggle phones, check-ins, reminders and reviews at once. We take routine calls and scheduling questions off their plate and keep patients coming back, with privacy handled carefully.',
    pains: [
      ['Phones ring during check-in', 'Callers on hold hang up, and the front desk is pulled in two directions.'],
      ['No-shows and recall', 'Missed appointments and overdue recalls are lost visits that reminders can win back.'],
      ['Reviews matter for new patients', 'People choose a new dentist or therapist by reading reviews first.'],
    ],
    fits: [
      { service: 'AI phone receptionist', how: 'Answers hours, location, insurance and scheduling questions, and takes messages for the team. It does not give medical advice.' },
      { service: 'Online booking and reminders', how: 'Appointment reminders and recall nudges that cut down on empty chairs.' },
      { service: 'Review management', how: 'A review request after the visit and replies drafted for you, without patient details in public.' },
      { service: 'Inbox and admin automation', how: 'Routine paperwork and follow-ups that put themselves together for staff to review.' },
      { service: 'Staff AI training', how: 'Hands-on sessions so your team uses AI safely and knows what never goes into a chat.' },
    ],
    faqs: [
      ['How do you handle patient privacy?', 'Carefully. We keep health details out of tools that are not approved for them, and scope every build with your privacy requirements first. Bring your compliance questions to the call.'],
      ['Does it work with my practice software?', 'Often. We check what your practice management system allows and connect where it is safe to do so.'],
    ],
  },
]

const SERVICES_BY_NAME = new Map<string, Service>(
  SERVICE_GROUPS.flatMap(g => g.services.map(s => [s.name, s] as const)),
)

export function industryServices(industry: Industry): (Service & { how: string })[] {
  return industry.fits.map(f => {
    const service = SERVICES_BY_NAME.get(f.service)
    if (!service) throw new Error(`Unknown service "${f.service}" in industry ${industry.slug}`)
    return { ...service, how: f.how }
  })
}

export const getIndustry = (slug: string) => INDUSTRIES.find(i => i.slug === slug)
