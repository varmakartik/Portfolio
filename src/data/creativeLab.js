// Finished films, newest first. Put the files in public/ai-lab/ and add an entry such as:
// { src: '/ai-lab/portfolio-opener.mp4', poster: '/ai-lab/portfolio-opener.jpg', title: 'Portfolio opener', description: 'What the film shows.', orientation: 'portrait' }
// Leave out orientation for landscape films. The first film also becomes the cover of the Videos collection.
export const creativeVideos = []

const [coverVideo] = creativeVideos

export const creativeCollections = [
  { id: 'images', category: 'Images', title: 'Imagined worlds.', description: 'Visual explorations in atmosphere, light, and the unexpected.', medium: 'GENERATIVE IMAGERY', theme: 'landscape', number: '01', media: { type: 'image', src: '/ai-lab/stone-arch.jpg', alt: 'A pale stone arch reflected in a desert lake at sunrise' } },
  { id: 'films', category: 'Videos', title: 'Ideas in motion.', description: 'Short films, moving stories, and experiments with AI video.', medium: 'FILM & MOTION', theme: 'film', number: '02', ...(coverVideo && { media: { type: 'video', src: coverVideo.src, poster: coverVideo.poster } }) },
  { id: 'experiments', category: 'Experiments', title: 'Beyond the frame.', description: 'Creative tools, mixed media, and things that don’t fit a category.', medium: 'CREATIVE EXPLORATIONS', theme: 'sculpture', number: '03' },
]

export const creativeImages = [
  { src: '/ai-lab/stone-arch.jpg', alt: 'A pale stone arch reflected in a desert lake at sunrise' },
  { src: '/ai-lab/glass-bloom.jpg', alt: 'A translucent glass flower growing from dark moss', orientation: 'portrait' },
  { src: '/ai-lab/silver-tide.jpg', alt: 'Silver fabric floating above a black sand shore at dusk', orientation: 'portrait' },
  { src: '/ai-lab/sunlit-courtyard.jpg', alt: 'A warm stone courtyard with a circular opening and reflecting pool' },
  { src: '/ai-lab/levitating-sphere.jpg', alt: 'An ivory sphere hovering over a lavender salt flat at dawn' },
  { src: '/ai-lab/glass-jellyfish.jpg', alt: 'A luminous glass jellyfish sculpture suspended in dark water', orientation: 'portrait' },
  { src: '/ai-lab/moss-staircase.jpg', alt: 'A moss-covered spiral staircase beside a waterfall', orientation: 'portrait' },
  { src: '/ai-lab/copper-tree.jpg', alt: 'A copper tree glowing beside a still lake at twilight' },
  { src: '/ai-lab/limestone-tide.jpg', alt: 'Pale limestone terraces descending into a turquoise sea at dawn' },
  { src: '/ai-lab/fern-monolith.jpg', alt: 'A rain-soaked sandstone monolith with a miniature fern forest inside', orientation: 'portrait' },
  { src: '/ai-lab/copper-bird.jpg', alt: 'A copper and pearl paper bird poised above a still pool at sunset', orientation: 'portrait' },
  { src: '/ai-lab/raincloud-hourglass.jpg', alt: 'A glass hourglass containing a tiny raincloud and silver lake', orientation: 'portrait' },
]
