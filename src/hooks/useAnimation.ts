'use client'
import { useInView } from 'react-intersection-observer'

export function useAnimation(options = {}) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-50px',
    ...options
  })

  return { ref, inView }
}