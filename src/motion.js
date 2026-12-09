import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reducedMotionPreference = '(prefers-reduced-motion: reduce)'
const noMotionPreference = '(prefers-reduced-motion: no-preference)'
const fullyRevealed = 'inset(0% 0% 0% 0%)'
const fromTop = 'inset(0% 0% 100% 0%)'
const fromLeft = 'inset(0% 100% 0% 0%)'
const fromBottom = 'inset(100% 0% 0% 0%)'

function playOpening(hero) {
  hero.dataset.opening = ''
  const timeline = gsap.timeline({ onComplete: finishOpening })
  const find = (selector) => hero.querySelector(selector)
  const header = document.querySelector('.site-header > .shell')
  const curtain = find('.hero-opening')
  const title = find('.hero-title')
  const word = title.querySelector('span')
  const portrait = find('.hero-portrait')

  timeline.set(curtain, { visibility: 'visible' })
    .to(find('.hero-opening-left'), { xPercent: -104, duration: 1.18, ease: 'power3.inOut' }, 0.12)
    .to(find('.hero-opening-right'), { xPercent: 104, duration: 1.18, ease: 'power3.inOut' }, 0.12)
    .set(curtain, { visibility: 'hidden' }, 1.31)
    .fromTo(header, { y: -33, clipPath: fromTop }, {
      y: 0, clipPath: fullyRevealed, duration: 0.9, ease: 'power3.out', clearProps: 'transform,clipPath',
    }, 0.43)
    .fromTo(title, { clipPath: fromLeft }, {
      clipPath: fullyRevealed, duration: 1.33, ease: 'power3.inOut', clearProps: 'clipPath',
    }, 0.54)
    .fromTo(word, { yPercent: 79, scaleY: 0.47, scaleX: 1.12, skewX: -8, transformOrigin: 'left bottom' }, {
      yPercent: 0, scaleY: 1, scaleX: 1, skewX: 0, duration: 1.41, ease: 'power4.out',
      clearProps: 'transform,transformOrigin',
    }, 0.55)
    .fromTo(portrait, { y: 60, clipPath: fromBottom }, {
      y: 0, clipPath: fullyRevealed, duration: 1.54, ease: 'power3.inOut', clearProps: 'transform,clipPath',
    }, 0.98)
    .fromTo(hero.querySelectorAll('.hero-statement-line'), { yPercent: 64, clipPath: fromTop }, {
      yPercent: 0, clipPath: fullyRevealed, duration: 0.95, stagger: 0.15, ease: 'power4.out', clearProps: 'transform,clipPath',
    }, 1.71)
    .fromTo(hero.querySelectorAll('.hero-role, .hero-intro'), { x: -28, clipPath: fromLeft }, {
      x: 0, clipPath: fullyRevealed, duration: 0.83, stagger: 0.14, ease: 'power3.out', clearProps: 'transform,clipPath',
    }, 2.03)
    .fromTo(find('.hero-footer'), { clipPath: fromLeft }, {
      clipPath: fullyRevealed, duration: 0.78, ease: 'power3.out', clearProps: 'clipPath',
    }, 2.3)

  function onScroll() {
    if (window.scrollY > 32) timeline.progress(1)
  }

  function onKeyDown(event) {
    if (event.key === 'Tab') timeline.progress(1)
  }

  function removeSkipListeners() {
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('keydown', onKeyDown)
  }

  function finishOpening() {
    removeSkipListeners()
    if (hero.hasAttribute('data-opening')) {
      delete hero.dataset.opening
      hero.dispatchEvent(new Event('heroopeningend'))
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKeyDown)
  return finishOpening
}

function revealHeadings(root) {
  root.querySelectorAll('.section-heading').forEach((heading) => {
    if (heading.getBoundingClientRect().bottom <= 0) return
    gsap.timeline({
      scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
    })
      .fromTo(heading.querySelector('.section-display-title'), {
        yPercent: 110,
        skewY: 5,
        scaleX: 0.91,
        transformOrigin: 'left bottom',
      }, {
        yPercent: 0,
        skewY: 0,
        scaleX: 1,
        duration: 1.32,
        ease: 'power4.out',
        clearProps: 'transform,transformOrigin',
      })
      .fromTo(heading.querySelector('h2'), { x: -18, clipPath: fromLeft }, {
        x: 0, clipPath: fullyRevealed, duration: 0.72, ease: 'power3.out', clearProps: 'transform,clipPath',
      }, 0.55)
  })
}

function revealCards(elements, context, delay = 0.33) {
  const cards = Array.from(elements).filter((element) => element.getBoundingClientRect().bottom > 0)
  if (!cards.length) return

  gsap.set(cards, { y: 56, scale: 0.978, clipPath: fromTop })
  const photos = cards.flatMap((card) => Array.from(card.querySelectorAll('.profile-portrait, .folder-photo img')))
  if (photos.length) gsap.set(photos, { clipPath: fromLeft, scale: 1.045 })
  context.add('revealBatch', (batch) => {
    const sequence = gsap.timeline({ delay })
    batch.forEach((card, index) => {
      const at = index * 0.15
      sequence.to(card, {
        y: 0, scale: 1, clipPath: fullyRevealed,
        duration: 1.08, ease: 'power3.out', clearProps: 'transform,clipPath',
      }, at)

      const images = card.querySelectorAll('.profile-portrait, .folder-photo img')
      if (images.length) {
        sequence.to(images, {
          clipPath: fullyRevealed, scale: 1, duration: 1.08, stagger: 0.07,
          ease: 'power3.inOut', clearProps: 'transform,clipPath',
        }, at + 0.18)
      }
    })
  })

  const pending = []
  let flush = 0
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      pending.push(entry.target)
    }

    if (pending.length && !flush) {
      flush = window.setTimeout(() => {
        flush = 0
        for (let index = 0; index < pending.length; index += 3) {
          context.revealBatch(pending.slice(index, index + 3))
        }
        pending.length = 0
      }, 110)
    }
  }, { rootMargin: '0px 0px -80px' })
  cards.forEach((card) => observer.observe(card))

  return () => {
    observer.disconnect()
    window.clearTimeout(flush)
  }
}

export function usePortfolioMotion(heroRef, contentRef) {
  const opened = useRef(false)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(reducedMotionPreference, () => {
      opened.current = true
    })
    media.add(noMotionPreference, (context) => {
      const hero = heroRef.current
      const content = contentRef.current
      if (!hero || !content) return undefined
      const opening = !opened.current && window.scrollY < 24 && ['', '#top'].includes(window.location.hash)
      opened.current = true
      const stopListening = opening ? playOpening(hero) : undefined
      revealHeadings(content)
      const stopCards = revealCards(content.querySelectorAll(
        '.profile-glow, .strength-grid > .border-glow-card, .contact-description, .contact-actions, .contact-addresses',
      ), context)
      return () => {
        stopListening?.()
        stopCards?.()
      }
    })
    return () => media.revert()
  }, [heroRef, contentRef])
}

export function useWorkReveals(gridRef, category) {
  const previousCategory = useRef(category)

  useLayoutEffect(() => {
    const changed = category !== previousCategory.current
    previousCategory.current = category
    const media = gsap.matchMedia()
    media.add(noMotionPreference, (context) => {
      const grid = gridRef.current
      if (!grid) return
      return revealCards(grid.children, context, changed ? 0.08 : 0.41)
    })
    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(refreshFrame)
      media.revert()
    }
  }, [gridRef, category])
}

