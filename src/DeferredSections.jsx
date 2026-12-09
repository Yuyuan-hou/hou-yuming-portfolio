import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const WorkGallery = lazy(() => import('./WorkGallery'))
const Grainient = lazy(() => import('./Grainient'))

function useNearViewport(ref, rootMargin, threshold) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const node = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
        observer.disconnect()
        setReady(true)
      }
    }, { rootMargin, threshold })
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, rootMargin, threshold])

  return ready
}

function LoadingWorks() {
  return <div className="work-loading" role="status">正在加载作品集…</div>
}

export function DeferredWorkGallery() {
  const sectionRef = useRef(null)
  const ready = useNearViewport(sectionRef, '640px 0px', 0)

  return (
    <div ref={sectionRef}>
      {ready ? (
        <Suspense fallback={<LoadingWorks />}>
          <WorkGallery />
        </Suspense>
      ) : <div className="work-loading" aria-hidden="true" />}
    </div>
  )
}

export function PortfolioBackdrop() {
  const backgroundRef = useRef(null)
  const ready = useNearViewport(backgroundRef, '0px', 0.02)

  return (
    <div className="page-grain" ref={backgroundRef} aria-hidden="true">
      {ready && (
        <Suspense fallback={null}>
          <Grainient
            colors={['#0c0b0e', '#20151c', '#422022', '#722e23', '#9b432b']}
            angle={55}
            flow={1.1}
            scale={1.3}
            speed={0.65}
            silk={0.45}
            grainAmount={0.105}
            grainAnimated={false}
            variation={3}
            stir={0.85}
            clickSwirl={false}
            intro={false}
            dpr={1}
          />
        </Suspense>
      )}
    </div>
  )
}

