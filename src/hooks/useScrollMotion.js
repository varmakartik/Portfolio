import { useEffect } from 'react'
import { scrollToSection } from '../utils/sectionNavigation'

// Scroll-driven motion for the home page. Content is complete and visible without it:
// it is skipped for visitors who prefer reduced motion, and loads after the page does.
export function useScrollMotion() {
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    let cancelled = false
    let cleanUp = () => {}
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia()

      // The reel comes first: it lengthens the page, and effects below it are measured after it.
      // On large screens, scrolling down moves the design reel sideways. Elsewhere it swipes.
      media.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 700px) and (pointer: fine)', () => {
        const reel = document.querySelector('.design-reel')
        const track = reel?.querySelector('.design-track')
        if (!track) return
        reel.classList.add('is-pinned')
        const distance = () => Math.max(0, track.scrollWidth - reel.clientWidth)
        const tween = gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: reel, start: 'center 54%', end: () => `+=${distance()}`, pin: true, scrub: 0.3, invalidateOnRefresh: true } })
        // Tabbing to a card that is off screen scrolls the page until the card is in view.
        const showFocused = event => {
          reel.scrollLeft = 0
          const card = event.target.closest('li')
          if (!card || !distance() || !event.target.matches(':focus-visible')) return
          const progress = Math.min(1, Math.max(0, (card.offsetLeft - 60) / distance()))
          const { start, end } = tween.scrollTrigger
          window.scrollTo({ top: start + (end - start) * progress, behavior: 'instant' })
        }
        reel.addEventListener('focusin', showFocused)
        return () => { reel.classList.remove('is-pinned'); reel.removeEventListener('focusin', showFocused) }
      })

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const scrub = (targets, from, to, trigger, start, end) =>
          document.querySelector(trigger) && gsap.fromTo(targets, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.4 } })

        // The hero drifts apart as you leave it.
        scrub('.hero-surname', { x: 0 }, { x: 70 }, '#hero', 'top top', 'bottom top')
        scrub('.portrait-frame img', { scale: 1.02, yPercent: 0 }, { scale: 1.14, yPercent: 6 }, '#hero', 'top top', 'bottom top')
        scrub('.portrait-orbit', { rotation: 5 }, { rotation: 16 }, '#hero', 'top top', 'bottom top')

        // Headings are drawn across as they arrive.
        gsap.utils.toArray('.studio-section-heading h2').forEach(heading => gsap.fromTo(heading,
          { clipPath: 'inset(-10% 100% -20% -2%)' },
          { clipPath: 'inset(-10% -5% -20% -2%)', ease: 'none', scrollTrigger: { trigger: heading, start: 'top 92%', end: 'top 62%', scrub: 0.4 } }))

        // The receipt feeds out of the top edge like a real printer.
        scrub('.receipt-paper', { yPercent: -125, rotation: 0 }, { yPercent: 0, rotation: -2 }, '.product-lead', 'top 78%', 'top 22%')

        // The statement lights up at reading pace.
        scrub('.notes-statement span', { opacity: 0.18 }, { opacity: 1, stagger: 0.4 }, '.notes-statement', 'top 82%', 'top 34%')
      })

      // The pinned reel makes the page taller, so return to the section in the address.
      const id = window.location.hash.slice(1)
      if (id) scrollToSection(id, { immediate: true, updateHistory: false })

      // Images, filters and accordions change the page height; keep positions correct.
      let height = document.documentElement.scrollHeight
      let timer
      const observer = new ResizeObserver(() => {
        clearTimeout(timer)
        timer = setTimeout(() => {
          const current = document.documentElement.scrollHeight
          if (Math.abs(current - height) < 3) return
          ScrollTrigger.refresh()
          height = document.documentElement.scrollHeight
        }, 200)
      })
      observer.observe(document.body)
      cleanUp = () => { clearTimeout(timer); observer.disconnect(); media.revert() }
    }).catch(error => console.warn('Scroll motion did not load.', error))
    return () => { cancelled = true; cleanUp() }
  }, [])
}
