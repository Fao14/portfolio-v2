import type { CaseStudy } from './types'

export const fayreds: CaseStudy = {
  slug: 'fayreds',
  name: 'Fayreds Travel',
  number: '04',
  category: 'UI/UX Design · Front-end · Travel',
  headline: 'Bringing a travel creator’s bookings, brand deals and partnerships under one roof.',
  intro:
    'Designing and building the website for Faith Mutune, the Kenyan travel creator behind Fayreds Travel, so every trip request, marketing enquiry and partnership offer reaches her in one place.',
  liveUrl: 'https://fayreds.vercel.app',
  heroImage: {
    src: '/images/fayreds-hero.jpg',
    alt: 'Fayreds Travel homepage with the headline "Work with the best Travel Creator in Africa" and photos of Faith at the beach and on a jet ski',
  },
  phonePages: ['/images/fayreds-m-home-1.jpg', '/images/fayreds-m-home-2.jpg', '/images/fayreds-m-home-3.jpg'],
  previewPages: ['/images/fayreds-hero.jpg', '/images/fayreds-services.jpg', '/images/fayreds-work.jpg', '/images/fayreds-awards.jpg'],
  theme: { accent: '#1B6D9C', soft: '#EAF4FB', dark: '#0F2433', accentText: '#1B6D9C' },
  layout: 'journey',
  route: { from: 'DMs', fromNote: 'TikTok, WhatsApp, email', to: 'Inbox', toNote: 'One booking flow' },
  feed: ['Hi Faith! Can you plan our trip to Kenya?', 'Can you make a TikTok for our hotel?', 'We’d love to partner. What commission?', 'How much for 4 people?'],

  overview: {
    facts: [
      { label: 'Client', value: 'Faith Mutune, Fayreds Travel' },
      { label: 'My role', value: 'UI/UX Designer & Developer' },
      { label: 'Tools', value: 'Figma, Next.js, Tailwind CSS' },
      { label: 'Year', value: 'December 2026' },
    ],
    background:
      'Faith Mutune is a travel creator who shares her trips on TikTok, Instagram and Facebook. Through Fayreds Travel she plans trips for people visiting Kenya, makes marketing content for hotels and travel brands, and takes on commission-based partnerships. The idea started at the Africa’s Talking Hospitality & Tourism Hackathon, where my team built a first version. I then took it on as a real client project and designed and built it again from scratch.',
    audience: 'Travellers planning a trip to Kenya, hotels and brands looking for marketing, and travel businesses offering partnerships.',
    objectives: [
      'Bring all of Faith’s enquiries into one place',
      'Explain her three services quickly',
      'Show her work and recognition so visitors trust her',
      'Collect the details Faith needs before she replies',
    ],
  },

  challenge: {
    statement: 'Every request started in a DM and ended in scattered back-and-forth.',
    context:
      'People found Faith on TikTok and messaged her there. Each conversation then moved to WhatsApp or email, and Faith searched different sites by hand for deals. Trip plans, brand deals and partnership offers all arrived the same way, mixed together.',
    evidence: 'confirmed',
    painPoints: [
      { title: 'Requests in too many places', text: 'TikTok DMs, WhatsApp and email each held part of the conversation.', app: 'tiktok' },
      { title: 'Missing details', text: 'Faith had to ask the same questions every time: dates, group size, budget.', app: 'whatsapp' },
      { title: 'Three services, one inbox', text: 'A traveller, a hotel and a partner all needed a different conversation.', app: 'email' },
      { title: 'Trust from a first visit', text: 'Brands and travellers want proof of her work before they get in touch.', app: 'instagram' },
    ],
    whyItMatters:
      'When enquiries are scattered, replies are slow and some get lost. For a creator whose work comes from her community, every lost message is a lost trip or deal.',
  },

  users: [
    {
      name: 'Travellers',
      who: 'People visiting Kenya who want Faith to plan their trip.',
      needs: [
        { text: 'An easy way to ask for a trip plan', evidence: 'confirmed' },
        { text: 'To share dates, group size and budget once', evidence: 'confirmed' },
      ],
      goals: [{ text: 'A trip with the best experiences, without the stress of planning', evidence: 'confirmed' }],
      challenges: [{ text: 'Planning a trip in a new country is stressful', evidence: 'confirmed' }],
    },
    {
      name: 'Hotels, brands & partners',
      who: 'Hotels, restaurants, travel brands and tour businesses that want marketing or a partnership.',
      needs: [
        { text: 'To see the brands Faith has worked with', evidence: 'confirmed' },
        { text: 'To say what content or commission they have in mind', evidence: 'confirmed' },
      ],
      goals: [{ text: 'Reach Faith’s audience with content that works', evidence: 'confirmed' }],
      challenges: [{ text: 'Knowing who to contact and how', evidence: 'confirmed' }],
    },
  ],

  stories: [
    {
      user: 'Travellers',
      items: [
        {
          story: 'As a traveller, I want to tell Faith about my trip once so that she can plan it without lots of back-and-forth.',
          answer: 'A travel consultation form: arrival date, days, adults and children, Airbnb or hotel, interests, places and an optional budget in KES or USD.',
          feature: 'Travel consultation form',
          status: 'built',
        },
        {
          story: 'As a traveller, I want to know how I will hear back so that I am not left waiting in a DM.',
          answer: 'Every form ends with "You’ll receive a reply by email", and Faith replies from one inbox.',
          feature: 'Email replies',
          status: 'built',
        },
      ],
    },
    {
      user: 'Hotels, brands & partners',
      items: [
        {
          story: 'As a hotel, I want to see Faith’s past work so that I can trust her with my marketing.',
          answer: 'Work samples: TikTok videos for brands like Pizza Inn, China Southern Airlines and Vivo, which play right on the page.',
          feature: 'Work samples',
          status: 'built',
        },
        {
          story: 'As a brand, I want to say exactly what I need so that Faith can reply with a clear offer.',
          answer: 'A marketing form for business type and the content wanted, and a partnership form for the offer, price per person and commission.',
          feature: 'Marketing and partnership forms',
          status: 'built',
        },
      ],
    },
  ],

  solution: {
    intro:
      'I worked in two rounds. First I designed a rich, animated concept. Then, after Faith’s feedback, I designed and built a simpler site focused on one thing: getting the right request to her.',
    steps: [
      {
        title: 'Round one: a premium concept',
        text: 'I explored two directions, one immersive and one clean and structured, and chose the immersive one. It had a video hero, trip ideas filmed by Faith, upcoming group trips on an animated road and a postcard-style message form.',
        images: [
          {
            src: '/images/fayreds-a-hero.jpg',
            alt: 'Concept homepage with a full-screen photo of Faith and the headline "Kenya’s best big views, tried by me first"',
            caption: 'The first concept: immersive and full of motion.',
          },
          {
            src: '/images/fayreds-a-trips-road.jpg',
            alt: 'Concept section with upcoming group trips placed along a winding road',
            caption: 'Group trips along an animated road.',
          },
        ],
      },
      {
        title: 'Listening to the client',
        text: 'Faith wanted something simpler. Her main problem was that planning a trip is stressful, so the site should focus on that. No animations, no trips or prices on display, and no consultation fee on the page. People fill in a form, and she replies later. I kept the concept as a design exploration and started a new site for her.',
        images: [
          {
            src: '/images/fayreds-a-postcard.jpg',
            alt: 'Concept postcard form addressed "Hi Faith," with topic chips and name and email fields',
            caption: 'The concept’s postcard form became the starting point for the real one.',
          },
        ],
      },
      {
        title: 'A calmer look',
        text: 'A light palette of lagoon blue and soft gold on white, with rounded cards and Faith’s own photos doing the work.',
        palette: [
          { name: 'Lagoon', hex: '#1B6D9C' },
          { name: 'Sky', hex: '#F1F8FF' },
          { name: 'Soft gold', hex: '#FFF6CD' },
          { name: 'White', hex: '#FFFFFF' },
        ],
      },
      {
        title: 'One page, one goal',
        text: 'Instead of separate pages, everything sits on one page that leads to the same button: Book with Faith. Each section answers a question a visitor has before they get in touch.',
        sitemap: [
          { page: 'Home', children: ['Hero and numbers', 'About me', 'How I can help', 'Out exploring', 'Work samples', 'Awards and press'] },
          { page: 'Book with Faith', children: ['Plan my trip', 'Market my business', 'Commission based partnership', 'Send a message'] },
        ],
      },
      {
        title: 'Three services, then proof',
        text: 'The three services come first, each in one sentence. Then the proof: work samples that play on the page, and her awards and press.',
        images: [
          { src: '/images/fayreds-services.jpg', alt: 'Book with Faith section with three service cards', caption: 'Three services at a glance.' },
          { src: '/images/fayreds-work.jpg', alt: 'Work samples section with six TikTok videos for brands', caption: 'Brand work that plays right on the page.' },
        ],
      },
      {
        title: 'A form that asks the right questions',
        text: 'Book with Faith first asks what the visitor wants to work on, then shows a form made for that request. Faith gets every detail she needs in one message, and a hidden field keeps out spam bots.',
        images: [
          { src: '/images/fayreds-booking.jpg', alt: 'Book with Faith window asking "What would you like to work on?" with three options', caption: 'Step one: choose a service.' },
          { src: '/images/fayreds-consultation.jpg', alt: 'Travel consultation form with dates, travellers, stay type and interests', caption: 'Step two: a form made for that request.' },
        ],
      },
      {
        title: 'Made for the phone',
        text: 'Most visitors arrive from the link in Faith’s TikTok or Instagram bio, so they are on a phone. On a small screen the sections stack into one easy scroll, and the booking form comes in short parts, one question group at a time.',
        phones: [
          {
            pages: ['/images/fayreds-m-home-1.jpg', '/images/fayreds-m-home-2.jpg', '/images/fayreds-m-home-3.jpg'],
            mode: 'scroll',
            caption: 'The home page on a phone.',
            alt: 'The Fayreds Travel home page on a phone: the hero, the three services and the Out exploring photos',
          },
          {
            pages: ['/images/fayreds-m-book-1.jpg', '/images/fayreds-m-book-2.jpg', '/images/fayreds-m-book-3.jpg'],
            mode: 'slides',
            caption: 'Booking on a phone, part by part.',
            alt: 'Booking on a phone: choosing a service, then part 1 and part 2 of the travel consultation form',
          },
        ],
      },
      {
        title: 'From a DM to one inbox',
        text: 'The journey now ends in one place, whichever service a visitor needs.',
        flowTitle: 'Visitor journey',
        flowDone: 'Request in Faith’s inbox ✓',
        flow: ['Tap the link in Faith’s bio', 'See her services and work', 'Book with Faith', 'Choose a service', 'Fill in the form', 'Get a reply by email'],
      },
    ],
  },

  outcome: {
    summary:
      'I designed and built a focused website for Fayreds Travel that brings trip requests, marketing enquiries and partnership offers into one inbox, with all the details Faith needs to reply.',
    features: [
      { name: 'Hero with Faith’s numbers and recognition', status: 'built' },
      { name: 'Three service cards', status: 'built' },
      { name: 'Work samples with TikTok videos that play on the page', status: 'built' },
      { name: 'Awards and press', status: 'built' },
      { name: 'Book with Faith: a form for each service', status: 'built' },
      { name: 'Replies by email, with spam protection', status: 'built' },
      { name: 'Works on phones, with the form in short parts', status: 'built' },
    ],
    stack: ['Figma', 'Next.js', 'Tailwind CSS'],
    note: 'I designed both rounds myself, then built the final site in Next.js and Tailwind CSS. It is moving to its own domain, fayredstravel.com.',
  },

  showcase: [
    { src: '/images/fayreds-hero.jpg', alt: 'Fayreds Travel homepage', caption: 'Homepage' },
    { src: '/images/fayreds-awards.jpg', alt: 'Awards and press section', caption: 'Awards and press', wide: true },
    { src: '/images/fayreds-a-trips.jpg', alt: 'Concept trip ideas carousel', caption: 'From the first concept: trip ideas filmed by Faith', wide: true },
  ],

  reflection: {
    learned:
      'My favourite design was not what the client needed. Fayreds taught me to treat feedback as part of the process: the simpler site solves Faith’s real problem better than the richer one.',
    improve:
      'Next, I would show Faith how many requests come in through each service, so she can see what her audience asks for most.',
  },

  next: { name: 'Pedni Honey', slug: 'pedni-honey', available: true },
}
