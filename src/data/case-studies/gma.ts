import type { CaseStudy } from './types'

export const gma: CaseStudy = {
  slug: 'gma',
  name: 'GMA Sports & Business',
  number: '02',
  category: 'Brand · UI/UX Design · Front-end',
  headline: 'Giving a two-division consultancy its first home online.',
  intro:
    'Designing and building the first website for a consultancy that brings sports business advisory and legal services together, for clients from athletes to governments.',
  heroImage: {
    src: '/images/gma-hero.jpg',
    alt: 'GMA Sports & Business homepage with the headline "Empowering Sports. Elevating Business."',
  },
  liveUrl: 'https://gmasportsandbusiness.com',
  previewPages: ['/images/gma-hero.jpg', '/images/gma-who-we-are.jpg', '/images/gma-services.jpg', '/images/gma-why.jpg'],
  theme: { accent: '#D0B230', soft: '#F4F1E6', dark: '#0F172A' },
  layout: 'stadium',

  overview: {
    facts: [
      { label: 'Client', value: 'GMA Sports & Business Consultancy' },
      { label: 'My role', value: 'Logo, UI/UX design & front-end, working alone' },
      { label: 'Tools', value: 'Figma, React, Tailwind CSS' },
      { label: 'Timeline', value: '1 month, 2026' },
    ],
    background:
      'GMA Sports & Business Consultancy brings legal expertise and business strategy together in one practice, with a Consultancy division and a Legal division. Before this project, it had no website.',
    audience:
      'Federations and governments first, then sports organisations, athletes, brands and the creative industries.',
    objectives: [
      'Make GMA visible online, with a logo and brand people recognise',
      'Give GMA one place to share all its services',
      'Look credible to federations and governments',
      'Make booking a consultation easy from anywhere on the site',
    ],
  },

  challenge: {
    statement: 'A growing consultancy with clients across sport, business and law, and no website.',
    context:
      'GMA had no online home. The practice had no way to be seen by the federations and governments it wanted to work with, and no way to share its services beyond word of mouth.',
    evidence: 'confirmed',
    painPoints: [
      { title: 'Not seen', text: 'Federations and governments searching for advisers could not find GMA.' },
      { title: 'No way to share services', text: 'There was no link to send that explained what GMA offers.' },
      { title: 'No brand', text: 'The practice had no logo or visual identity to be recognised by.' },
    ],
    whyItMatters:
      'For a consultancy, the website is often the first meeting. Without one, GMA was invisible to the clients it most wanted to reach.',
  },

  users: [
    {
      name: 'Federations & governments',
      who: 'The clients GMA most wanted to reach: sports federations, governments and sports organisations.',
      needs: [
        { text: 'To find GMA and see what it offers', evidence: 'confirmed' },
        { text: 'Proof that GMA is credible: team, partners, experience', evidence: 'assumption' },
      ],
      goals: [{ text: 'Choose one partner for governance, strategy and legal work', evidence: 'assumption' }],
      challenges: [{ text: 'GMA could not be found online', evidence: 'confirmed' }],
    },
    {
      name: 'Athletes & creatives',
      who: 'Athletes, entertainers and people in fashion looking for advice, management or legal support.',
      needs: [
        { text: 'To understand quickly what GMA can do for them', evidence: 'assumption' },
        { text: 'An easy way to book a consultation', evidence: 'confirmed' },
      ],
      goals: [{ text: 'Find an adviser they can trust with their career', evidence: 'assumption' }],
      challenges: [{ text: 'Legal and business advice usually come from separate firms', evidence: 'assumption' }],
    },
  ],

  stories: [
    {
      user: 'Federations & governments',
      items: [
        {
          story: 'As a federation, I want to see who is behind GMA so that I can trust them with governance work.',
          answer: 'A Team page with each person’s bio, experience and credentials, plus a "What sets our practice apart" section.',
          feature: 'Team and Why GMA',
          status: 'built',
        },
        {
          story: 'As a brand, I want to see how GMA thinks so that I can judge its expertise.',
          answer: 'An Insights page for GMA to share its thinking.',
          feature: 'Insights',
          status: 'built',
        },
        {
          story: 'As an organisation, I want clear contact details so that I can reach the right person.',
          answer: 'A Contact page with the office address, email and hours, plus WhatsApp and Instagram links.',
          feature: 'Contact',
          status: 'built',
        },
      ],
    },
    {
      user: 'Athletes & creatives',
      items: [
        {
          story: 'As an athlete, I want to understand what GMA offers so that I know if it can help me.',
          answer: 'A homepage that says who GMA serves in one line, then introduces the two divisions.',
          feature: 'Homepage and Who we are',
          status: 'built',
        },
        {
          story: 'As a creative, I want to find the legal service that fits me so that I contact the right people.',
          answer: 'Services grouped by discipline, including sports, entertainment and fashion law.',
          feature: 'Services',
          status: 'built',
        },
        {
          story: 'As a visitor, I want to book a consultation easily so that I can start working with GMA.',
          answer: 'A gold Book Consultation button in the navigation and the hero. It opens an email to GMA, ready to send.',
          feature: 'Book a consultation',
          status: 'built',
        },
      ],
    },
  ],

  solution: {
    intro:
      'Because GMA had no website, the work started from nothing: a brand, a structure and a tone that would let one practice speak to athletes and governments at the same time.',
    steps: [
      {
        title: 'Starting with the brand',
        text: 'GMA had no logo, so I designed one, then built the identity around it: deep navy and gold, an elegant serif for headlines and a clean sans-serif for reading. It feels serious enough for a legal practice and confident enough for sport.',
        palette: [
          { name: 'Navy', hex: '#0F172A' },
          { name: 'Gold', hex: '#D0B230' },
          { name: 'Ivory', hex: '#FAFAF8' },
          { name: 'Slate', hex: '#6B7483' },
        ],
      },
      {
        title: 'Structuring the site around two divisions',
        text: 'The services sit under two divisions, Consultancy and Legal, so visitors can find the right discipline without needing to know how the firm is organised. Team and Insights build trust; Contact and Book Consultation close the journey.',
        sitemap: [
          { page: 'Home' },
          { page: 'Consultancy', children: ['Sports Advisory & Management', 'Capacity Building', 'Business & Strategy', 'Data & Digital Innovation'] },
          { page: 'Legal', children: ['Sports Law', 'Entertainment Law', 'Fashion Law'] },
          { page: 'Team' },
          { page: 'Contact' },
          { page: 'Insights' },
        ],
      },
      {
        title: 'One practice, two disciplines',
        text: 'The "Who we are" section explains the idea in one line, "One consultancy, two disciplines, working as one", with a card for each division beside it.',
        images: [
          {
            src: '/images/gma-who-we-are.jpg',
            alt: 'Who we are section with Consultancy Division and Legal Division cards',
            caption: 'Each division gets its own card, side by side.',
          },
        ],
      },
      {
        title: 'Guiding visitors to a consultation',
        text: 'Every page leads to one action. The journey moves from who GMA is, to what it does, to why it can be trusted, and ends with booking a consultation, which opens an email to GMA.',
        flowTitle: 'Visitor journey',
        flowDone: 'Email ready to send ✓',
        flow: ['Land on the homepage', 'Meet the two divisions', 'Explore a service', 'Meet the team', 'Click Book Consultation', 'Email opens, ready to send'],
      },
      {
        title: 'Building trust on the page',
        text: 'A partnerships figure and a "Trusted across Sports, Business & Law" badge sit on the hero photo. Further down, six reasons explain what sets the practice apart, from international expertise to an athlete-centred approach.',
        images: [
          {
            src: '/images/gma-why.jpg',
            alt: 'What sets our practice apart section with six reasons and icons',
            caption: 'Six reasons, each with its own icon.',
          },
        ],
      },
    ],
  },

  outcome: {
    summary:
      'In one month, working alone, I designed GMA’s logo and built its first website. Since launch, GMA is becoming known to new clients.',
    features: [
      { name: 'Logo and visual identity', status: 'built' },
      { name: 'Homepage with hero, partnerships figure and calls to action', status: 'built' },
      { name: 'Who we are, with Consultancy and Legal division cards', status: 'built' },
      { name: 'Services across both divisions', status: 'built' },
      { name: 'What sets our practice apart', status: 'built' },
      { name: 'Team page with bios, experience and credentials', status: 'built' },
      { name: 'Insights page', status: 'built' },
      { name: 'Contact page with office, email, hours, WhatsApp and Instagram', status: 'built' },
      { name: 'Book Consultation button that opens an email', status: 'built' },
      { name: 'Responsive layout for phones and tablets', status: 'built' },
    ],
    stack: ['Figma', 'React', 'Tailwind CSS'],
    note: 'I worked alone: I designed the logo and website in Figma, then built the front end in React and Tailwind CSS.',
  },

  showcase: [
    { src: '/images/gma-hero.jpg', alt: 'GMA homepage', caption: 'Homepage' },
    { src: '/images/gma-services.jpg', alt: 'Services section with seven disciplines', caption: 'Services: two divisions, one practice', wide: true },
    { src: '/images/gma-team.jpg', alt: 'Team page with a profile card and Bio, Experience and Credentials tabs', caption: 'Team: bio, experience and credentials for each person' },
    { src: '/images/gma-contact.jpg', alt: 'Contact page with office, email and hours, and a Ready to book a consultation card', caption: 'Contact: every way to reach GMA, and one clear call to book' },
    { src: '/images/gma-mobile.jpg', alt: 'GMA homepage and Who we are section on a phone', caption: 'Mobile: home and who we are', wide: true },
  ],

  reflection: {
    learned:
      'Creating the logo was the hardest part. It had to feel athletic and trustworthy at the same time, for sport and for law. It taught me that a brand starts with one clear idea, and every colour, font and page after it follows that idea.',
    improve:
      'Next, I would add a booking form that lets visitors choose a division and a service, so GMA receives better-qualified enquiries.',
  },

  next: { name: 'Afritech Sports', slug: 'afritech', available: true },
}
