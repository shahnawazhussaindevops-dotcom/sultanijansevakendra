"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform, useSpring } from "motion/react"

interface FrameScrollProps {
  totalFrames?: number
  children?: React.ReactNode
}

export default function FrameScroll({ totalFrames = 300 }: FrameScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [currentFrame, setCurrentFrame] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [progress, setProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001,
  })

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, totalFrames - 1])

  useEffect(() => {
    let mounted = true
    const images: HTMLImageElement[] = []

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image()
      const padded = String(i).padStart(3, "0")
      img.src = `/frames/frame_${padded}_delay-0.033s.png`
      images.push(img)
    }

    let loaded = 0
    const onLoad = () => {
      loaded++
      if (loaded >= totalFrames && mounted) {
        setImagesLoaded(true)
      }
    }

    images.forEach((img) => {
      if (img.complete) {
        onLoad()
      } else {
        img.addEventListener("load", onLoad)
        img.addEventListener("error", onLoad)
      }
    })

    return () => { mounted = false }
  }, [totalFrames])

  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (v) => {
      setCurrentFrame(Math.round(v))
      setProgress(Math.round(smoothProgress.get() * 100))
    })
    return () => unsubscribe()
  }, [frameIndex, smoothProgress])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !imagesLoaded) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      if (!rect) return
      canvas.width = rect.width
      canvas.height = rect.height
    }

    resize()
    window.addEventListener("resize", resize)

    const img = new Image()
    const padded = String(currentFrame).padStart(3, "0")
    img.src = `/frames/frame_${padded}_delay-0.033s.png`

    img.onload = () => {
      const { width, height } = canvas
      const imgAspect = img.width / img.height
      const canvasAspect = width / height

      let drawW: number, drawH: number, dx: number, dy: number
      if (canvasAspect > imgAspect) {
        drawH = height
        drawW = height * imgAspect
        dx = (width - drawW) / 2
        dy = 0
      } else {
        drawW = width
        drawH = width / imgAspect
        dx = 0
        dy = (height - drawH) / 2
      }

      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(img, dx, dy, drawW, drawH)
    }

    return () => {
      window.removeEventListener("resize", resize)
    }
  }, [currentFrame, imagesLoaded])

  return (
    <section
      ref={containerRef}
      className="relative h-[400vh] sm:h-[500vh]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />

        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary-light border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted font-body">Loading animation frames...</p>
            </div>
          </div>
        )}

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <div className="glass rounded-full px-4 py-2 flex items-center gap-3">
            <div className="w-32 h-1.5 bg-surface-light rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-light via-accent to-secondary rounded-full"
                style={{ width: useTransform(smoothProgress, [0, 1], ["0%", "100%"]) }}
              />
            </div>
            <span className="text-xs text-muted font-mono min-w-[3ch] text-right">
              {progress}%
            </span>
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-black text-white drop-shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Sultani Jan
            <br />
            <span className="text-gradient">Seva Kendra</span>
          </motion.h1>
          <motion.p
            className="mt-4 text-lg sm:text-xl text-white/80 font-body max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Your One-Stop Solution for All Government &amp; Cyber Cafe Services
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            <a
              href="#services"
              className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 transition-all font-medium"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Contact Us
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 animate-bounce pointer-events-none">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
