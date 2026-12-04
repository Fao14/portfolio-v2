export const profile = {
  name: 'Faith Ouma',
  firstName: 'Faith',
  email: 'faithouma003@gmail.com',
  linkedin: 'https://www.linkedin.com/in/faith-ouma-5565b2280',
  github: 'https://github.com/Fao14',
  // Add your Behance link here when it's ready. It stays hidden while empty.
  behance: '',
  photo: '/images/faith.jpg',
  available: true,

  roles: ['UI/UX Designer', 'Creative Developer', 'Nairobi, Kenya'],

  statement: 'I turn ideas into thoughtful digital experiences through design, creativity and technology.',

  intro: [
    "I'm a designer passionate about creating digital experiences that are visually compelling, intuitive and purposeful.",
    'I enjoy exploring how people interact with digital products, understanding the problems they face and translating those insights into thoughtful interfaces.',
    'My work sits at the intersection of creativity, user experience and technology. From the first sketch to the final interface, I enjoy bringing ideas to life.',
  ],

  details: [
    { label: 'Based in', value: 'Nairobi, Kenya' },
    { label: 'Currently at', value: 'Little' },
    { label: 'Studying', value: 'Business Information Technology' },
    { label: 'Designing since', value: '2023' },
  ],

  // The About story, told in chapters as you scroll. `visual` picks the picture on the right.
  chapters: [
    {
      label: '2023',
      title: 'I taught myself UI/UX design',
      text: 'My journey into tech started with the fundamentals: design principles and user research, then user stories and user flows on small projects. I learned to turn what someone asks for into something people can actually use.',
      visual: 'flow',
    },
    {
      label: '2025',
      title: 'I started freelancing',
      text: 'In November 2025 I took on my first clients, designing and building websites in sports technology, consultancy and e-commerce: Afritech Sports, GMA Sports & Business and Pedni Honey. Every project starts in Figma.',
      visual: 'projects',
    },
    {
      label: '2026',
      title: 'I joined Little as an intern',
      text: 'From June to September 2026 I was a UI/UX Design & Front-end Development Intern at Little. Most of my work was coding: fixing bugs and updating the interface of a live company website in React, JavaScript and TypeScript, with the product and development team.',
      visual: 'code',
    },
    {
      label: 'Studying',
      title: 'Business Information Technology',
      text: "Alongside the work, I'm studying for a BSc in Business Information Technology at Co-operative University of Kenya, graduating in 2027. It's why I design for the business as well as the user.",
      visual: 'degree',
    },
    {
      label: 'Today',
      title: 'Still designing, always learning',
      text: "I still work at Little, now in another department, and I keep freelancing. I'm learning back-end development with Node.js and exploring AI and large language models, with certificates from Moringa School and Cyberiad Labs.",
      visual: 'today',
    },
  ],

  certifications: [
    {
      title: 'Introduction to AI and LLMs',
      issuer: 'Cyberiad Labs',
      date: 'November 2026',
      details: '4 weeks · 16 sessions · 4 weekly quizzes passed',
      image: '/certificates/introduction-to-ai-and-llms-cyberiad-labs.jpg',
      verifyUrl: 'https://cyberiadlabs.com/certificates/CYB-FRCWMV3A4JFV',
    },
    {
      title: 'Generative AI Essentials for Software Developers',
      issuer: 'Moringa School',
      date: 'March 2026',
      details: 'Course taken 2–27 March 2026',
      image: '/certificates/generative-ai-essentials-moringa-school.jpg',
      verifyUrl: '',
    },
  ],

  community: [
    { role: 'Ambassador', org: 'IEEE Student Branch, Co-operative University of Kenya', date: '2026' },
    { role: 'Member', org: 'Google Developer Group (GDG), Co-operative University of Kenya', date: '' },
  ],


  toolkit: [
    {
      group: 'Design',
      items: ['UI/UX Design', 'User Research', 'User Flows', 'Wireframing', 'Prototyping', 'Interface Design', 'Design Systems', 'Visual Design'],
    },
    { group: 'Tools', items: ['Figma', 'FigJam', 'Framer'] },
    { group: 'Development', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'] },
  ],

  principles: [
    {
      title: 'Understand',
      text: 'Understand the people, problems and context behind every digital experience.',
    },
    {
      title: 'Explore',
      text: 'Explore ideas, layouts, interactions and visual directions before settling on a solution.',
    },
    {
      title: 'Create',
      text: 'Translate concepts into meaningful, intuitive and functional experiences.',
    },
  ],
}
