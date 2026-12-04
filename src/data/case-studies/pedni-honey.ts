import type { CaseStudy } from './types'

export const pedniHoney: CaseStudy = {
  slug: 'pedni-honey',
  name: 'Pedni Honey',
  number: '01',
  category: 'UI/UX Design · Front-end · E-commerce',
  headline: 'From scattered orders to one place to shop, pay and track.',
  intro:
    'Designing an online store and order system for a Kenyan honey business whose sales were spread across WhatsApp, Facebook and phone calls.',
  heroImage: {
    src: '/images/pedni-hero.jpg',
    alt: 'Pedni Honey homepage with the headline "Nature\'s Golden Gift" and a honey dipper',
  },
  previewPages: ['/images/pedni-hero.jpg', '/images/pedni-shop.jpg', '/images/pedni-services.jpg', '/images/pedni-why.jpg'],
  theme: { accent: '#F4B41A', soft: '#FFF4D6', dark: '#3B2A10' },

  overview: {
    facts: [
      { label: 'Client', value: 'Pedni Honey Apiaries Limited' },
      { label: 'My role', value: 'UI/UX Designer & Full-stack Developer' },
      { label: 'Tools', value: 'Figma, React, Tailwind CSS, FastAPI, PostgreSQL, Paystack' },
      { label: 'Year', value: '2026' },
    ],
    background:
      'Pedni Honey Apiaries Limited is a Kenyan business selling honey, beekeeping equipment and services such as training. It handles about 100 orders a month.',
    audience:
      'Customers buying honey and equipment, the staff who process their orders, and the management who oversee the business.',
    objectives: [
      'Give customers one reliable place to see current products and prices',
      'Let customers order and pay with M-Pesa without back-and-forth messages',
      'Give staff one list of orders, with each payment linked to its order',
    ],
  },

  challenge: {
    statement: 'Orders were getting lost between WhatsApp, Facebook and phone calls.',
    context:
      'Customers ordered wherever they found the business. Staff then pieced each order together across three channels and matched M-Pesa messages to orders by hand.',
    evidence: 'confirmed',
    painPoints: [
      { title: 'Missed orders', text: 'Some orders were overlooked in busy chats and call logs.' },
      { title: 'Customers not reached', text: 'Some customers never got a reply or an update.' },
      { title: 'Wrong deliveries', text: 'Some deliveries did not reach the right place.' },
      {
        title: 'Manual payment matching',
        text: 'Staff matched M-Pesa payment messages to orders by hand.',
      },
      {
        title: 'Out-of-date information',
        text: 'Product details and prices drifted apart across different social media posts.',
      },
    ],
    visual: 'channels',
    whyItMatters:
      'At about 100 orders a month, every lost order or mismatched payment costs the business money and customer trust.',
  },

  users: [
    {
      name: 'Customers',
      who: 'People buying honey for their homes, and beekeepers buying equipment.',
      needs: [
        { text: 'Current products and prices in one place', evidence: 'confirmed' },
        { text: 'A simple way to pay with M-Pesa', evidence: 'confirmed' },
      ],
      goals: [{ text: 'Order quickly and know when it will arrive', evidence: 'assumption' }],
      challenges: [
        { text: 'Outdated product posts', evidence: 'confirmed' },
        { text: 'Waiting for replies about orders', evidence: 'confirmed' },
      ],
    },
    {
      name: 'Admin staff',
      who: 'The team that receives orders, confirms payments and arranges delivery.',
      needs: [
        { text: 'Every order in one list', evidence: 'confirmed' },
        { text: 'Payments linked to orders automatically', evidence: 'confirmed' },
      ],
      goals: [{ text: 'Spend less time chasing messages and more time fulfilling orders', evidence: 'assumption' }],
      challenges: [{ text: 'Matching M-Pesa messages to orders by hand', evidence: 'confirmed' }],
    },
    {
      name: 'Management',
      who: 'The people running the business.',
      needs: [{ text: 'A clear view of all orders', evidence: 'assumption' }],
      goals: [{ text: 'Understand how the business is doing without asking staff', evidence: 'assumption' }],
      challenges: [{ text: 'Order information scattered across channels', evidence: 'confirmed' }],
    },
  ],

  stories: [
    {
      user: 'Customers',
      items: [
        {
          story: 'As a customer, I want to browse available honey products so that I can compare products and prices.',
          answer: 'A shop page with category filters and search, loaded from one product database.',
          feature: 'Product catalogue',
          status: 'built',
        },
        {
          story: 'As a customer, I want to view product details so that I can make an informed purchase.',
          answer: 'Product cards and detail views with price, category and stock status.',
          feature: 'Product details',
          status: 'built',
        },
        {
          story: 'As a customer, I want to add products to a cart so that I can organise my purchase.',
          answer: 'A cart in the main navigation, available on every page.',
          feature: 'Shopping cart',
          status: 'built',
        },
        {
          story: 'As a customer, I want to pay through M-Pesa so that I can complete my order conveniently.',
          answer: 'Checkout runs through Paystack: the customer chooses M-Pesa, approves the prompt on their phone, and the payment is confirmed automatically.',
          feature: 'M-Pesa checkout',
          status: 'built',
        },
        {
          story: 'As a customer, I want to receive order updates so that I know the progress of my purchase.',
          answer: 'Order history and tracking in the customer account.',
          feature: 'Order tracking',
          status: 'built',
        },
      ],
    },
    {
      user: 'Admin staff',
      items: [
        {
          story: 'As an administrator, I want to manage products so that customers see current information.',
          answer: 'Products live in one database, so a change shows everywhere at once.',
          feature: 'Product management',
          status: 'built',
        },
        {
          story: 'As staff, I want to view and manage orders so that no purchase is overlooked.',
          answer: 'Every order is saved in one place instead of across chats and calls.',
          feature: 'Order management',
          status: 'built',
        },
        {
          story: 'As staff, I want payments linked to the right orders so that I no longer match M-Pesa messages by hand.',
          answer: "Paystack confirms each payment, and the confirmation is saved to its order with the payment reference.",
          feature: 'Payment matching',
          status: 'built',
        },
      ],
    },
    {
      user: 'Management',
      items: [
        {
          story: 'As management, I want a central view of business orders so that operations are easier to monitor.',
          answer: 'An admin dashboard showing orders and their status.',
          feature: 'Admin dashboard',
          status: 'built',
        },
      ],
    },
  ],

  solution: {
    intro:
      'The goal was not just a nicer storefront. It was to move ordering and payment out of chats and into one system that customers and staff both use.',
    steps: [
      {
        title: 'Starting with the brand',
        text: 'My first Figma exploration focused on the brand and the honey itself: a hero, an about section, products, values and contact. It set the warm, natural tone. The next step was to design for ordering, payment and order tracking.',
        images: [
          {
            src: '/images/pedni-figma.jpg',
            alt: 'First Figma exploration of the Pedni Honey hero with a honey jar and a bee',
            caption: 'First exploration: a brand-led single page.',
          },
        ],
      },
      {
        title: 'Structuring the site around tasks',
        text: 'Working from the user stories, I organised the site around what people come to do: shop for products, request services, check their cart and get in touch. Accounts and admin sit behind sign-in.',
        sitemap: [
          { page: 'Home' },
          { page: 'Products', children: ['Categories', 'Search', 'Product details'] },
          { page: 'Services', children: ['Training', 'Bulk orders', 'Consultation'] },
          { page: 'Cart', children: ['Checkout', 'Paystack payment'] },
          { page: 'Account', children: ['Orders', 'Tracking'] },
          { page: 'Admin', children: ['Products', 'Orders', 'Payments'] },
        ],
      },
      {
        title: 'Designing the order and payment flow',
        text: 'Checkout is built around M-Pesa, the way customers already pay, using Paystack. The customer approves a prompt on their phone, Paystack confirms the payment, and it is recorded against the order, so staff no longer match M-Pesa messages by hand.',
        flow: ['Browse products', 'Add to cart', 'Checkout with Paystack', 'Approve M-Pesa prompt', 'Paystack confirms payment', 'Order saved with payment reference'],
      },
      {
        title: 'Making the shop easy to scan',
        text: 'One product card is used everywhere: image, category, name, price, stock status and an Add to Cart button. Category filters and search sit above the grid so customers can narrow a growing catalogue quickly.',
        images: [
          {
            src: '/images/pedni-shop.jpg',
            alt: 'Pedni Honey shop page with a search bar, category filters and product cards',
            caption: 'Search, category filters and stock status on every card.',
          },
        ],
      },
      {
        title: 'A warm, natural visual identity',
        text: 'Honey yellow for actions, cream and soft sage backgrounds, a warm serif for headlines and a rounded sans-serif for everything else. Calm enough to trust, warm enough to feel like the product.',
        palette: [
          { name: 'Honey', hex: '#F2C014' },
          { name: 'Cream', hex: '#FFF8DC' },
          { name: 'Sage', hex: '#EAF1E4' },
          { name: 'Ink', hex: '#1A1A1A' },
        ],
      },
    ],
  },

  outcome: {
    summary:
      'I designed and built a platform that brings product discovery, ordering, M-Pesa payment and order administration into one place, replacing three scattered channels with one system for customers and staff.',
    features: [
      { name: 'Product catalogue with categories, search and stock levels', status: 'built' },
      { name: 'Product details and shopping cart', status: 'built' },
      { name: 'M-Pesa checkout through Paystack, with automatic payment confirmation', status: 'built' },
      { name: 'Customer accounts: sign-up, login, OTP password reset', status: 'built' },
      { name: 'Order history and tracking', status: 'built' },
      { name: 'Training, bulk order and consultation requests', status: 'built' },
      { name: 'Product reviews', status: 'built' },
      { name: 'Admin dashboard for products and orders', status: 'built' },
      { name: 'Order notifications to customers', status: 'built' },
    ],
    stack: ['Figma', 'React', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Paystack'],
    note: 'I designed the platform in Figma, then built it end to end: the React front end and the FastAPI back end with a PostgreSQL database and Paystack payments.',
  },

  showcase: [
    { src: '/images/pedni-hero.jpg', alt: 'Pedni Honey homepage', caption: 'Homepage' },
    { src: '/images/pedni-admin.jpg', alt: 'Admin dashboard with revenue, orders, recent orders and low stock alerts', caption: 'Admin dashboard: sales, orders and stock in one view' },
    { src: '/images/pedni-mobile.jpg', alt: 'Pedni Honey homepage and featured products on a phone', caption: 'Mobile: home and featured products' },
    { src: '/images/pedni-cart.jpg', alt: 'Shopping cart with order summary', caption: 'Cart with a clear order summary' },
    { src: '/images/pedni-checkout.jpg', alt: 'Checkout form with delivery details and M-Pesa payment', caption: 'Checkout: delivery details, then an M-Pesa prompt' },
    { src: '/images/pedni-services.jpg', alt: 'Services section with training, bulk orders and consultation', caption: 'Services', wide: true },
    { src: '/images/pedni-why.jpg', alt: 'Why Choose Us section with four promises', caption: 'Why choose us', wide: true },
  ],

  reflection: {
    learned:
      'Writing user stories for staff, not only customers, shaped what I designed: some of the most important screens in this project are ones customers never see.',
    improve:
      'Next, I would test checkout with customers on their own phones, and track missed orders and delivery problems over time so future improvements are guided by evidence.',
  },

  next: { name: 'GMA Sports & Business', slug: 'gma', available: true },
}
