# Portfolio content guide

## Projects

Edit `src/data/projects.js` for project descriptions, repository links, demos, and engineering notes. `src/data/projectPresentation.js` supplies each project's category and visual theme. The current project artwork is an interface concept, not a screenshot or a statement about production usage.

## Products and freelance

`src/data/products.js` holds the commercial products (E-Receipt, E-Receipt Central, KAI). Do not add client names, volumes, or private technical details there. The receipt picture uses invented sample data.

`src/data/freelance.js` holds the freelance services and the four working steps. **Start a project** opens the contact form with the subject filled in.

## UI/UX designs

`src/data/designs.js` holds the text for the ten concepts, and `src/designs/screens.jsx` and `screens.css` hold the working screens shown on `/design`. After changing a screen, run `npm run capture:designs` to refresh the home page previews in `public/design/` and the link preview `public/og.jpg`.

## How I think

`src/data/notes.js` holds the large statement and the problem stories. Add a new story whenever a bug teaches you something.

## Scroll motion

`src/hooks/useScrollMotion.js` holds all GSAP scroll effects for the home page. It loads after the page and is skipped for visitors who prefer reduced motion. Keep the pinned design reel first in that file, because effects below it are measured after it.

## AI Creative Lab

The home page includes the lab at `/#ai-lab`. Its dedicated gallery is `/ai-lab` (the existing Vercel SPA rewrite supports direct visits).

Edit `src/data/creativeLab.js`. Collections without `media.src` display the designed placeholder and **In progress**. Twelve images are published; no films have been published yet. Prompts for new work are in `AI_LAB_IMAGE_PROMPTS.md` and `AI_LAB_VIDEO_PROMPTS.md`.

To publish an image, put the JPEG in `public/ai-lab/` and add it to `creativeImages`. Its prompt is read from the entry with the same filename in `AI_LAB_IMAGE_PROMPTS.md`.

```js
{ src: '/ai-lab/my-image.jpg', alt: 'A description of the actual image', orientation: 'portrait' }
```

To publish a video, add it to `creativeVideos`:

```js
{ src: '/ai-lab/my-film.mp4', poster: '/ai-lab/my-film.jpg', title: 'My film', description: 'What it shows.', orientation: 'portrait' }
```

The first video replaces the placeholder, appears in the Videos tab, and changes that card's status to **Published**. Leave out `orientation` for landscape files. Update the lab-wide introduction/status when the first collection launches. Videos have native controls and do not autoplay.

## GitHub activity

The username comes from `personalInfo.socials.github`. The calendar fetches public profile contribution data from the GitHub Contributions API (`https://github.com/grubersjoe/github-contributions-api`) using `?y=last`. This is a third-party service, not a GitHub-authenticated integration. No API token is needed or exposed. Responses are cached in memory for one hour. The widget validates data, aborts after 12 seconds, and offers retry/profile links on failure. Dates and metrics are derived from the returned data; no demo contribution counts are shown.

## Navigation and accessibility

Section destinations are defined in `src/utils/sectionNavigation.js`. `src/components/layout/Navbar.jsx` lists which sections stay visible (`primaryIds`); the rest go in the **More** menu. Ctrl K opens search. Heading wrappers use `data-section-heading`, so navigation uses a single measured header offset. Keep navigation order consistent with section order in `src/App.jsx`.

Project dialogs open directly, trap keyboard focus, close with Escape, and restore focus. Animations respect reduced-motion preferences. The contribution calendar supports arrow keys, Home, and End.

Run `npm test`, `npm run lint`, and `npm run build` before publishing.

# Portfolio chat and KAI

The existing chat panel in `src/components/ui/PortfolioChat.jsx` keeps its current layout and styling. Set `VITE_KAI_API_URL` to the public base URL of the KAI FastAPI service to enable AI replies. The frontend calls `/health` when the page loads, posts questions to `/chat`, and uses the existing local `getPortfolioReply` response when KAI is missing, unhealthy, or fails during a request. A stand-in reply has an **Ask KAI again** button, and KAI is also retried on the next message.

Render's free plan stops the bot after about 15 minutes without traffic, and starting it again takes 30 to 60 seconds. The page-load call starts it early, and a question sent meanwhile waits for it (up to 100 seconds) instead of getting a stand-in reply.

The panel subtitle reports `KAI online`, `Connecting to KAI…`, `KAI is waking up · up to a minute`, or `KAI unavailable · Portfolio guide active`. Each answer is labelled `KAI` or `Portfolio guide (KAI unavailable)` so visitors can tell which mode answered it.

New messages enter with a subtle fade and lift, disabled under reduced-motion preferences. On every question, the chat reads the current section from the page's existing navigation anchors and sends its section ID plus a short text excerpt to KAI. This lets KAI resolve "this section" and similar questions without changing the chat layout. The local fallback guide uses the same section ID for those questions.

For local testing, run the KAI backend on `http://127.0.0.1:8000`; the development portfolio uses that URL by default. Set `VITE_KAI_API_URL` if KAI runs elsewhere. For a deployed portfolio, configure the variable in the hosting environment with a publicly reachable HTTPS backend URL. Keep `GROQ_API_KEY` only on the backend; never add it as a Vite variable.

