"use client"

import { useEffect, useRef } from "react"

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; alpha: number }

// Snow falling over the whole site. A canvas behind nothing (pointer-events
// off), so it never blocks clicks. Pauses while the tab is hidden and stays
// off for visitors who ask for reduced motion.
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let frame = 0
    let last = performance.now()

    const makeFlake = (anywhere: boolean): Flake => {
      const r = Math.random() * 2.6 + 0.8
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -r * 2,
        r,
        speed: 18 + r * 14 + Math.random() * 10, // px per second; bigger flakes fall faster
        drift: Math.random() * 18 + 6,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.45 + 0.45,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Scale the amount of snow with the screen, so phones don't get a blizzard
      const target = Math.round(Math.min(160, (width * height) / 11000))
      while (flakes.length < target) flakes.push(makeFlake(true))
      flakes.length = target
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.y += f.speed * dt
        f.phase += dt * 0.9
        const x = f.x + Math.sin(f.phase) * f.drift
        if (f.y > height + f.r * 2) {
          flakes[i] = makeFlake(false)
          continue
        }
        ctx.beginPath()
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`
        ctx.shadowColor = "rgba(150,170,200,0.6)"
        ctx.shadowBlur = 2
        ctx.fill()
      }
      frame = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      cancelAnimationFrame(frame)
      if (!document.hidden) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    resize()
    frame = requestAnimationFrame(tick)
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  )
}
