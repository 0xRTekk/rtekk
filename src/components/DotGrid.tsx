import { useEffect, useRef, useCallback } from 'react'

const SPACING = 22
const DOT_R = 1.4
const RADIUS = 150

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null })
  const fadeValRef = useRef(0)
  const fadeTargetRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  function lerp(a: number, b: number, t: number) {
    return a + (b - a) * t
  }

  const getDimColor = useCallback((): [number, number, number, number] => {
    return document.documentElement.classList.contains('light')
      ? [0, 0, 0, 0.1]
      : [255, 255, 255, 0.14]
  }, [])

  const getCyanColor = useCallback((): [number, number, number, number] => {
    return document.documentElement.classList.contains('light')
      ? [8, 145, 178, 1]
      : [6, 182, 212, 1]
  }, [])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    fadeValRef.current += (fadeTargetRef.current - fadeValRef.current) * 0.08

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const dim = getDimColor()
    const cyan = getCyanColor()
    const cols = Math.ceil(canvas.width / SPACING) + 1
    const rows = Math.ceil(canvas.height / SPACING) + 1
    const { x: mx, y: my } = mouseRef.current
    const fade = fadeValRef.current

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * SPACING
        const y = r * SPACING

        let color = dim

        if (mx !== null && my !== null && fade > 0.01) {
          const dx = x - mx
          const dy = y - my
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < RADIUS) {
            const rawT = 1 - dist / RADIUS
            const t = rawT * rawT // quadratic falloff = smooth gradient
            const f = t * fade
            color = [
              lerp(dim[0], cyan[0], f),
              lerp(dim[1], cyan[1], f),
              lerp(dim[2], cyan[2], f),
              lerp(dim[3], cyan[3], f),
            ]
          }
        }

        ctx.beginPath()
        ctx.arc(x, y, DOT_R, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${color[3]})`
        ctx.fill()
      }
    }

    rafRef.current = requestAnimationFrame(draw)
  }, [getDimColor, getCyanColor])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Resize canvas to match layout size
    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    // Pause when hero scrolls out of view
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!rafRef.current) rafRef.current = requestAnimationFrame(draw)
        } else {
          if (rafRef.current) {
            cancelAnimationFrame(rafRef.current)
            rafRef.current = null
          }
        }
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    // Mouse tracking on parent hero section
    const hero = canvas.parentElement
    if (!hero) return

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      fadeTargetRef.current = 1
    }

    const onMouseLeave = () => {
      mouseRef.current = { x: null, y: null }
      fadeTargetRef.current = 0
    }

    hero.addEventListener('mousemove', onMouseMove)
    hero.addEventListener('mouseleave', onMouseLeave)

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      io.disconnect()
      hero.removeEventListener('mousemove', onMouseMove)
      hero.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [draw])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
