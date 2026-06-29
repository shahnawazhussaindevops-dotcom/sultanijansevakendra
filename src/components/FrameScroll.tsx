"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { useScroll, useSpring, useTransform, motion, type MotionValue } from "motion/react"

const TOTAL_FRAMES = 300
const BUFFER = 5

const slideTexts = [
  {
    text: "Sultani Jan Seva Kendra",
    sub: "Your trusted local cyber cafe",
    start: 0,
    end: 0.2,
  },
  {
    text: "Government Documentation",
    sub: "PAN · Aadhaar · Voter ID · Passport",
    start: 0.15,
    end: 0.4,
  },
  {
    text: "CSC VLE Certified",
    sub: "E-District Kendra Prabhari · Bank BC Partner",
    start: 0.35,
    end: 0.6,
  },
  {
    text: "12+ Years of Service",
    sub: "5000+ happy clients · 50+ services · 100+ partner villages",
    start: 0.55,
    end: 0.8,
  },
  {
    text: "Visit Us Today",
    sub: "Sunar wali gali, Bhangel chowki, Bhangel, Noida 201301",
    start: 0.75,
    end: 1,
  },
]

function SlideText({
  item,
  progress,
}: {
  item: (typeof slideTexts)[number]
  progress: MotionValue<number>
}) {
  const range = item.end - item.start
  const x = useTransform(progress, [item.start, item.start + range * 0.4], [-120, 0])
  const opacity = useTransform(
    progress,
    [item.start, item.start + range * 0.3, item.end - range * 0.2, item.end],
    [0, 1, 1, 0]
  )
  const blur = useTransform(progress, [item.start, item.start + range * 0.3], [6, 0])
  const filter = useTransform(blur, (v) => (v ? `blur(${v}px)` : "none"))

  return (
    <motion.div
      style={{ x, opacity, filter }}
      className="absolute left-8 sm:left-12 md:left-16 lg:left-24 top-1/2 -translate-y-1/2 max-w-xl pointer-events-none"
    >
      <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.05] tracking-tight text-balance">
        {item.text}
      </h2>
      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/60 font-body max-w-md leading-relaxed">
        {item.sub}
      </p>
    </motion.div>
  )
}

export default function FrameScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map())
  const currentRef = useRef(0)
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 25,
    restDelta: 0.001,
  })

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1])

  const getFrameSrc = useCallback((i: number) => {
    const padded = String(i).padStart(3, "0")
    return `/frames/frame_${padded}_delay-0.033s.png`
  }, [])

  useEffect(() => {
    const loadBatch = (start: number, end: number) => {
      const promises: Promise<void>[] = []
      for (let i = start; i <= end; i++) {
        if (cacheRef.current.has(i)) continue
        promises.push(new Promise((resolve) => {
          const img = new Image()
          img.onload = () => {
            cacheRef.current.set(i, img)
            resolve()
          }
          img.onerror = () => resolve()
          img.src = getFrameSrc(i)
        }))
      }
      return Promise.all(promises)
    }

    loadBatch(0, Math.min(9, TOTAL_FRAMES - 1)).then(() => {
      setLoaded((p) => {
        const n = p + Math.min(10, TOTAL_FRAMES)
        if (n >= TOTAL_FRAMES) setReady(true)
        return n
      })
    })

    const loadRemaining = async () => {
      for (let batch = 10; batch < TOTAL_FRAMES; batch += 20) {
        await loadBatch(batch, Math.min(batch + 19, TOTAL_FRAMES - 1))
        setLoaded((p) => {
          const n = p + Math.min(20, TOTAL_FRAMES - p)
          if (n >= TOTAL_FRAMES) setReady(true)
          return n
        })
        await new Promise((r) => setTimeout(r, 0))
      }
    }
    loadRemaining()
  }, [getFrameSrc])

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const img = cacheRef.current.get(index)
    if (!img) return

    const { width, height } = canvas
    const imgAspect = img.naturalWidth / img.naturalHeight
    const canvasAspect = width / height

    let dw: number, dh: number, dx: number, dy: number
    if (canvasAspect > imgAspect) {
      dw = width
      dh = width / imgAspect
      dx = 0
      dy = (height - dh) / 2
    } else {
      dh = height
      dw = height * imgAspect
      dx = (width - dw) / 2
      dy = 0
    }

    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(img, dx, dy, dw, dh)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      if (!rect) return
      canvas.width = rect.width * (window.devicePixelRatio || 1)
      canvas.height = rect.height * (window.devicePixelRatio || 1)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      const ctx = canvas.getContext("2d")
      if (ctx) ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1)
      drawFrame(currentRef.current)
    }

    resize()
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [drawFrame])

  useEffect(() => {
    const unsub = frameIndex.on("change", (v) => {
      const idx = Math.round(v)
      if (idx === currentRef.current) return
      currentRef.current = idx
      drawFrame(idx)

      const start = Math.max(0, idx - BUFFER)
      const end = Math.min(TOTAL_FRAMES - 1, idx + BUFFER)
      for (let i = start; i <= end; i++) {
        if (!cacheRef.current.has(i)) {
          const img = new Image()
          img.onload = () => { cacheRef.current.set(i, img); if (i === idx) drawFrame(idx) }
          img.src = getFrameSrc(i)
        }
      }
    })
    return () => unsub()
  }, [frameIndex, drawFrame, getFrameSrc])

  return (
    <section
      ref={containerRef}
      className="relative h-[500vh] sm:h-[600vh]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-black">
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-30">
            <div className="text-center">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs text-white/40 font-mono">
                Loading {loaded}/{TOTAL_FRAMES}
              </p>
            </div>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />

        <div className="absolute inset-0 z-10">
          {slideTexts.map((item) => (
            <SlideText key={item.text} item={item} progress={smoothProgress} />
          ))}
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-100"
                  style={{ width: `${Math.round(scrollYProgress.get() * 100)}%` }}
                />
              </div>
              <span className="text-[10px] text-white/40 font-mono min-w-[2ch] text-right">
                {Math.round(scrollYProgress.get() * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
