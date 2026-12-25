// Real problems Kartik worked through, told as question and answer.
// Keep client names and private technical details out of this file: it is public.
export const notes = [
  { question: 'Why did my chatbot give everyone the same answer?', project: 'KAI', href: '#products',
    found: 'It looked like a bad prompt. It was arithmetic. Every question sent the whole knowledge file, so the free AI plan ran out after about one question a minute, and the site quietly fell back to canned replies.',
    learned: 'Measure before rewriting. Sending only the relevant facts brought replies from about 45 seconds down to one or two.' },
  { question: 'Why did nothing send after a paused service came back?', project: 'E-Receipt', href: '#products',
    found: 'Pausing saved a cut-off time. Resuming never cleared it, so every waiting message still looked too old to send.',
    learned: 'Any change that can be switched on needs its way back written and tested at the same time.' },
  { question: 'What happens if someone steals a login token?', project: 'Zero Authentication System', href: '#projects',
    found: 'A stolen refresh token looks exactly like a real one. The giveaway is that it gets used twice.',
    learned: 'Swap the token on every use. If an old one ever returns, close the whole session and ask for a fresh sign-in.' },
  { question: 'How do you build a screen on top of an AI that improvises?', project: 'Careerly', href: '#projects',
    found: 'Gemini wrote good career advice in a different shape every time, and the page needs one shape it can rely on.',
    learned: 'Ask for structured data, check it, and only then draw it. The AI suggests; the code decides.' },
]
export const statement = 'I like to know why something works before I decide how to build it.'
