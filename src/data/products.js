// Products Kartik has built for real use. Independent projects live in projects.js.
// Keep client names, transaction volumes and private technical details out of this file: it is public.
export const products = {
  receipt: {
    title: 'E-Receipt',
    context: 'Built at Retail Rockets, in use by retail clients',
    description: 'A customer pays at the till and their receipt arrives on WhatsApp. It opens as a page in the store’s own branding, with past purchases and their profile alongside.',
    points: [
      'One platform for many retail companies, each with its own stores and branding',
      'Separate messages for sales and for returns',
      'Checks that a store, its settings and the customer’s number are ready before sending',
    ],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'Oracle Database'],
  },
  central: {
    title: 'E-Receipt Central',
    context: 'Built at Retail Rockets',
    description: 'The admin side of E-Receipt. One place to add companies and stores, manage licences, switch features on or off, and follow live logs when something goes wrong.',
    stack: ['React', 'Fastify', 'TypeScript', 'SQL Server'],
  },
  kai: {
    title: 'KAI',
    context: 'Built for this portfolio',
    description: 'The assistant on this site. It answers questions about my work in English, Hindi or Hinglish, using only my documented profile.',
    stack: ['Python', 'FastAPI', 'LangChain', 'Groq'],
  },
}
