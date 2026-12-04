import type { CaseStudy } from './types'

export const afritech: CaseStudy = {
  slug: 'afritech',
  name: 'Afritech Sports',
  number: '03',
  category: 'UI/UX Design · Front-end · Sports technology',
  headline: 'Showing a sports technology group’s devices and services to all of Africa.',
  intro:
    'Designing and building the website for a sports technology and performance innovation group that sells wearables, builds digital systems and advises governments.',
  heroImage: {
    src: '/images/afritech-hero.jpg',
    alt: 'Afritech Sports homepage with runners on a track and the headline "Africa’s leading sports technology & performance innovation group"',
  },
  previewPages: ['/images/afritech-hero.jpg', '/images/afritech-solutions.jpg', '/images/afritech-devices.jpg', '/images/afritech-contact.jpg'],
  theme: { accent: '#2EF5A0', soft: '#E6FBF1', dark: '#0B0A10', accentText: '#0B7A4B', heroDark: true },

  overview: {
    facts: [
      { label: 'Client', value: 'Afritech Sports' },
      { label: 'My role', value: 'UI/UX Designer & Front-end Developer' },
      { label: 'Tools', value: 'Figma, React, Tailwind CSS' },
      { label: 'Year', value: 'November 2025' },
    ],
    background:
      'Afritech Sports is a sports technology and performance innovation group. It distributes wearable and performance-tracking devices across Africa, builds digital systems for teams and academies, and advises governments on sports digital transformation. It was my first client project.',
    audience: 'Athletes, teams, clubs and academies, performance centres, federations and governments.',
    objectives: [
      'Explain three very different services in one clear place',
      'Show the devices Afritech sells, with the benefits that matter',
      'Show where in Africa Afritech works',
      'Turn interest into a strategy call or a contact request',
    ],
  },

  challenge: {
    statement: 'Three businesses in one: devices, digital systems and government advice.',
    context:
      'Afritech sells to a coach looking for a training wearable and to a ministry planning its sports data policy. The website had to make sense to both, and look as advanced as the technology it sells.',
    evidence: 'assumption',
    painPoints: [
      { title: 'Very different buyers', text: 'Athletes, clubs and governments each need a different first answer.' },
      { title: 'Products people don’t know yet', text: 'Devices like BlazePod or OliverPro need their benefits explained quickly.' },
      { title: 'Looking credible', text: 'A sports technology group needs a site that feels as modern as its products.' },
      { title: 'From interest to a call', text: 'Visitors need one clear next step: book a strategy call or get in touch.' },
    ],
    whyItMatters:
      'If a visitor cannot tell within seconds whether Afritech is for them, they leave before ever seeing a device or booking a call.',
  },

  users: [
    {
      name: 'Teams & academies',
      who: 'Coaches, clubs, academies and performance centres looking for training technology.',
      needs: [
        { text: 'To see which devices exist and what each one does', evidence: 'assumption' },
        { text: 'A link to learn more about a device', evidence: 'assumption' },
      ],
      goals: [{ text: 'Improve player performance and reduce injuries', evidence: 'assumption' }],
      challenges: [{ text: 'Sports technology can be hard to compare', evidence: 'assumption' }],
    },
    {
      name: 'Federations & governments',
      who: 'Ministries, national bodies and federations planning sports digital transformation.',
      needs: [
        { text: 'To understand Afritech’s advisory work', evidence: 'assumption' },
        { text: 'Proof of experience across Africa', evidence: 'assumption' },
      ],
      goals: [{ text: 'Find a partner for sports policy and data governance', evidence: 'assumption' }],
      challenges: [{ text: 'Trusting a technology partner at national level', evidence: 'assumption' }],
    },
  ],

  stories: [
    {
      user: 'Teams & academies',
      items: [
        {
          story: 'As a coach, I want to see the devices on offer so that I can choose one for my team.',
          answer: 'A "Devices we sell" section: a card for each device with a photo, three key benefits and a link to the official site.',
          feature: 'Devices catalogue',
          status: 'built',
        },
        {
          story: 'As an academy, I want to know what digital systems Afritech builds so that I can improve how we run.',
          answer: 'Three service cards near the top: sports analytics devices, sports tech solutions and government advisory.',
          feature: 'Solutions',
          status: 'built',
        },
      ],
    },
    {
      user: 'Federations & governments',
      items: [
        {
          story: 'As a ministry, I want to see where Afritech works so that I can trust its experience.',
          answer: 'An "Our African footprint" section listing the countries, starting with Kenya, the headquarters.',
          feature: 'African footprint',
          status: 'built',
        },
        {
          story: 'As a federation, I want an easy way to start a conversation so that I can discuss a project.',
          answer: 'A "Book strategy call" button in the navigation and a contact form with Afritech’s email and phone numbers beside it.',
          feature: 'Strategy call and contact form',
          status: 'built',
        },
      ],
    },
  ],

  solution: {
    intro:
      'I designed the site in Figma, then built it in React and Tailwind CSS. The aim was a site that feels like sports technology and still makes three very different services easy to follow.',
    steps: [
      {
        title: 'A look built for sports technology',
        text: 'A near-black base, neon green for headings and actions, and a futuristic display font. The site feels like the technology it sells, and green-outlined buttons stand out against the dark.',
        palette: [
          { name: 'Night', hex: '#0B0A10' },
          { name: 'Panel', hex: '#13131F' },
          { name: 'Neon green', hex: '#2EF5A0' },
          { name: 'Soft white', hex: '#E8E8EE' },
        ],
      },
      {
        title: 'Organising three businesses',
        text: 'Solutions and Devices each get their own place in the navigation, so a coach and a ministry can each go straight to what matters to them.',
        sitemap: [
          { page: 'Home' },
          { page: 'About' },
          { page: 'Solutions', children: ['Sports analytics devices', 'Sports tech solutions', 'Government advisory'] },
          { page: 'Devices', children: ['Soccerbee', 'OliverPro', 'BlazePod', 'A-Champs Rox Pro'] },
          { page: 'Insights' },
          { page: 'Contact' },
        ],
      },
      {
        title: 'Three services at a glance',
        text: 'Each service has an icon, a title in neon green and one sentence, so visitors understand all three in seconds.',
        images: [
          {
            src: '/images/afritech-solutions.jpg',
            alt: 'Three service cards and the start of the Devices we sell section',
            caption: 'Three services, then the devices.',
          },
        ],
      },
      {
        title: 'Devices people can compare',
        text: 'Every device card follows the same pattern: a photo, three benefits and a link to the official site. Visitors can compare devices without reading long descriptions.',
        images: [
          {
            src: '/images/afritech-devices.jpg',
            alt: 'BlazePod and A-Champs Rox Pro device cards, and the African footprint section',
            caption: 'The same card for every device makes them easy to compare.',
          },
        ],
      },
      {
        title: 'From interest to a strategy call',
        text: 'The journey ends in one place: a strategy call or the contact form.',
        flowTitle: 'Visitor journey',
        flowDone: 'Call requested ✓',
        flow: ['Land on the homepage', 'See the three services', 'Compare the devices', 'See the African footprint', 'Book a strategy call', 'Send the contact form'],
      },
    ],
  },

  outcome: {
    summary:
      'I designed and built Afritech’s website: a dark, modern site that explains three services, presents its devices clearly and leads visitors to a strategy call.',
    features: [
      { name: 'Homepage with hero and two calls to action', status: 'built' },
      { name: 'Solutions: three service cards', status: 'built' },
      { name: 'Devices catalogue with photos, benefits and links', status: 'built' },
      { name: 'Our African footprint', status: 'built' },
      { name: 'Book strategy call button', status: 'built' },
      { name: 'Contact form with email and phone details', status: 'built' },
    ],
    stack: ['Figma', 'React', 'Tailwind CSS'],
    note: 'I designed the website in Figma, then built the front end in React and Tailwind CSS.',
  },

  showcase: [
    { src: '/images/afritech-hero.jpg', alt: 'Afritech Sports homepage', caption: 'Homepage' },
    { src: '/images/afritech-solutions.jpg', alt: 'Services and devices', caption: 'Services and devices', wide: true },
    { src: '/images/afritech-contact.jpg', alt: 'Strategy call banner and contact form', caption: 'Book a strategy call, or send a message', wide: true },
  ],

  reflection: {
    learned:
      'As my first client project, Afritech taught me to start from what the client sells and who buys it, and let the structure of the site follow.',
    improve:
      'Next, I would add stories from teams using the devices, so visitors see results, not just products.',
  },

  next: { name: 'Pedni Honey', slug: 'pedni-honey', available: true },
}
