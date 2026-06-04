"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

type Particle = {
  x: number
  y: number
  targetX: number
  targetY: number
  baseX: number
  baseY: number
  vx: number
  vy: number
  radius: number
  alpha: number
  color: string
  phase: number
}

type GlowOrb = {
  x: number
  y: number
  radius: number
  color: string
  alpha: number
  speed: number
  phase: number
}

type NetworkNode = {
  x: number
  y: number
  phase: number
  warm?: boolean
}

type DeviceNavigator = Navigator & {
  deviceMemory?: number
}

const PARTICLE_COLORS = ["#ff9702", "#ffab33", "#1ca7ff", "#6bc5ff"]
const GLOW_ORBS: GlowOrb[] = [
  { x: 0.08, y: 0.34, radius: 220, color: "255, 151, 2", alpha: 0.14, speed: 0.00024, phase: 0.2 },
  { x: 0.72, y: 0.18, radius: 340, color: "255, 255, 255", alpha: 0.12, speed: 0.00018, phase: 1.7 },
  { x: 0.86, y: 0.45, radius: 260, color: "255, 151, 2", alpha: 0.11, speed: 0.00022, phase: 3.1 },
  { x: 0.32, y: 0.86, radius: 360, color: "28, 167, 255", alpha: 0.08, speed: 0.00016, phase: 4.4 },
]

const NETWORK_NODES: NetworkNode[] = [
  { x: 0.05, y: 0.78, phase: 0.2, warm: true },
  { x: 0.12, y: 0.65, phase: 1.1, warm: true },
  { x: 0.18, y: 0.72, phase: 2.2, warm: true },
  { x: 0.24, y: 0.52, phase: 3.1 },
  { x: 0.47, y: 0.31, phase: 1.6, warm: true },
  { x: 0.52, y: 0.25, phase: 2.4, warm: true },
  { x: 0.56, y: 0.42, phase: 3.4, warm: true },
  { x: 0.89, y: 0.34, phase: 0.8, warm: true },
  { x: 0.94, y: 0.52, phase: 2.8 },
]

const seededRandom = (seed: number) => {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

export function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [shouldRender, setShouldRender] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion) {
      setShouldRender(false)
      return
    }

    const nav = navigator as DeviceNavigator
    let isMobile = window.matchMedia("(max-width: 640px)").matches
    let isDesktop = window.matchMedia("(min-width: 1024px)").matches
    const hasLimitedHardware = (nav.deviceMemory ?? 8) <= 4 || navigator.hardwareConcurrency <= 4

    if (isMobile && hasLimitedHardware) {
      setShouldRender(false)
      return
    }

    const context = canvas.getContext("2d", { alpha: true })
    if (!context) return

    let animationFrame = 0
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let pointerX = -9999
    let pointerY = -9999
    let smoothPointerX = -9999
    let smoothPointerY = -9999
    let pointerActive = false
    let isDark = document.documentElement.classList.contains("dark")
    let intensity = isDark ? 1.52 : 0.78
    let targetIntensity = intensity

    const getParticleCount = () => {
      if (width < 640) return 38
      if (width < 1024) return 58
      return 108
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)

      isMobile = window.matchMedia("(max-width: 640px)").matches
      isDesktop = window.matchMedia("(min-width: 1024px)").matches
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * pixelRatio))
      canvas.height = Math.max(1, Math.floor(height * pixelRatio))
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const random = seededRandom(2037 + Math.round(width) + Math.round(height))

      particles = Array.from({ length: getParticleCount() }, () => {
        const x = random() * width
        const y = random() * height

        return {
          x,
          y,
          targetX: x,
          targetY: y,
          baseX: x,
          baseY: y,
          vx: (random() - 0.5) * (isMobile ? 0.1 : 0.16),
          vy: (random() - 0.5) * (isMobile ? 0.1 : 0.16),
          radius: random() * (isMobile ? 1.25 : 1.65) + 0.45,
          alpha: random() * 0.34 + 0.2,
          color: PARTICLE_COLORS[Math.floor(random() * PARTICLE_COLORS.length)],
          phase: random() * Math.PI * 2,
        }
      })
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDesktop) return
      const rect = canvas.getBoundingClientRect()
      pointerX = event.clientX - rect.left
      pointerY = event.clientY - rect.top
      if (!pointerActive) {
        smoothPointerX = pointerX
        smoothPointerY = pointerY
      }
      pointerActive = true
    }

    const handlePointerLeave = () => {
      pointerActive = false
    }

    const handleThemeChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ dark: boolean }>
      isDark = customEvent.detail.dark
      targetIntensity = customEvent.detail.dark ? 1.52 : 0.78
    }

    const draw = (time: number) => {
      intensity += (targetIntensity - intensity) * 0.035
      context.clearRect(0, 0, width, height)

      const gradientShift = Math.sin(time * 0.00028) * width * 0.08
      const gradient = context.createLinearGradient(gradientShift, 0, width + gradientShift, height)
      if (isDark) {
        gradient.addColorStop(0, "rgba(0, 18, 28, 0)")
        gradient.addColorStop(0.42, `rgba(0, 194, 255, ${0.07 * intensity})`)
        gradient.addColorStop(0.72, `rgba(255, 151, 2, ${0.05 * intensity})`)
        gradient.addColorStop(1, "rgba(0, 18, 28, 0)")
      } else {
        gradient.addColorStop(0, "rgba(255, 255, 255, 0)")
        gradient.addColorStop(0.36, `rgba(255, 255, 255, ${0.18 * intensity})`)
        gradient.addColorStop(0.68, `rgba(255, 151, 2, ${0.04 * intensity})`)
        gradient.addColorStop(1, `rgba(28, 167, 255, ${0.035 * intensity})`)
      }
      context.fillStyle = gradient
      context.fillRect(0, 0, width, height)

      for (const orb of GLOW_ORBS) {
        const orbX = width * orb.x + Math.sin(time * orb.speed + orb.phase) * width * 0.055
        const orbY = height * orb.y + Math.cos(time * orb.speed * 1.25 + orb.phase) * height * 0.05
        const orbRadius = Math.min(width, 1200) < 640 ? orb.radius * 0.48 : orb.radius
        const glow = context.createRadialGradient(orbX, orbY, 0, orbX, orbY, orbRadius)

        const lightBoost = isDark ? 1.15 : 1.05
        glow.addColorStop(0, `rgba(${orb.color}, ${orb.alpha * intensity * lightBoost})`)
        glow.addColorStop(0.35, `rgba(${orb.color}, ${orb.alpha * 0.42 * intensity * lightBoost})`)
        glow.addColorStop(1, `rgba(${orb.color}, 0)`)
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
      }

      if (pointerActive && isDesktop) {
        smoothPointerX += (pointerX - smoothPointerX) * 0.12
        smoothPointerY += (pointerY - smoothPointerY) * 0.12

        const cursorGlow = context.createRadialGradient(smoothPointerX, smoothPointerY, 0, smoothPointerX, smoothPointerY, 230)
        cursorGlow.addColorStop(0, `rgba(255, 151, 2, ${0.07 * intensity})`)
        cursorGlow.addColorStop(0.45, `rgba(28, 167, 255, ${0.045 * intensity})`)
        cursorGlow.addColorStop(1, "rgba(0, 18, 28, 0)")
        context.fillStyle = cursorGlow
        context.fillRect(0, 0, width, height)
      }

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index]
        const wave = Math.sin(time * 0.001 + particle.phase) * (isMobile ? 0.42 : 0.28) * intensity

        particle.baseX += particle.vx * intensity + wave * 0.08
        particle.baseY += particle.vy * intensity + Math.cos(time * 0.0008 + particle.phase) * (isMobile ? 0.1 : 0.06) * intensity

        if (particle.baseX < -12) particle.baseX = width + 12
        if (particle.baseX > width + 12) particle.baseX = -12
        if (particle.baseY < -12) particle.baseY = height + 12
        if (particle.baseY > height + 12) particle.baseY = -12

        particle.targetX = particle.baseX
        particle.targetY = particle.baseY

        if (pointerActive && isDesktop) {
          const dx = particle.baseX - smoothPointerX
          const dy = particle.baseY - smoothPointerY
          const distance = Math.sqrt(dx * dx + dy * dy)
          const influence = Math.max(0, 1 - distance / 260)
          const pull = Math.sin(time * 0.002 + particle.phase) * influence * 3.2

          particle.targetX += dx * influence * 0.045 + pull
          particle.targetY += dy * influence * 0.045 - pull
        } else if (isMobile) {
          particle.targetX += Math.sin(time * 0.00062 + particle.phase) * 5
          particle.targetY += Math.cos(time * 0.00054 + particle.phase) * 4
        }

        particle.x += (particle.targetX - particle.x) * 0.075
        particle.y += (particle.targetY - particle.y) * 0.075

        context.beginPath()
        context.shadowBlur = (isDark ? 18 : 10) * intensity
        context.shadowColor = particle.color
        context.fillStyle = `${particle.color}${Math.min(255, Math.round(particle.alpha * intensity * 255))
          .toString(16)
          .padStart(2, "0")}`
        context.arc(particle.x, particle.y, particle.radius * Math.min(intensity, 1.25), 0, Math.PI * 2)
        context.fill()
        context.shadowBlur = 0

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const nextParticle = particles[nextIndex]
          const dx = particle.x - nextParticle.x
          const dy = particle.y - nextParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          const maxDistance = isMobile ? 92 : 126
          if (distance < maxDistance) {
            context.beginPath()
            const isWarmLine = particle.color.includes("ff") || nextParticle.color.includes("ff")
            const lineAlpha = (isDark ? 0.13 : 0.055) * intensity * (1 - distance / maxDistance)
            context.strokeStyle = `rgba(${isWarmLine ? "255, 151, 2" : "28, 167, 255"}, ${lineAlpha})`
            context.lineWidth = (isDark ? 0.7 : 0.45) * Math.min(intensity, 1.2)
            context.moveTo(particle.x, particle.y)
            context.lineTo(nextParticle.x, nextParticle.y)
            context.stroke()
          }
        }
      }

      for (let index = 0; index < NETWORK_NODES.length; index += 1) {
        const node = NETWORK_NODES[index]
        const nodeX = width * node.x + Math.sin(time * 0.0007 + node.phase) * (isMobile ? 5 : 9)
        const nodeY = height * node.y + Math.cos(time * 0.0006 + node.phase) * (isMobile ? 4 : 8)
        const nodeColor = node.warm ? "255, 151, 2" : "28, 167, 255"

        for (let nextIndex = index + 1; nextIndex < NETWORK_NODES.length; nextIndex += 1) {
          const next = NETWORK_NODES[nextIndex]
          const nextX = width * next.x + Math.sin(time * 0.0007 + next.phase) * (isMobile ? 5 : 9)
          const nextY = height * next.y + Math.cos(time * 0.0006 + next.phase) * (isMobile ? 4 : 8)
          const distance = Math.hypot(nodeX - nextX, nodeY - nextY)
          const limit = width < 640 ? 150 : 230

          if (distance < limit) {
            context.beginPath()
            context.strokeStyle = `rgba(${node.warm || next.warm ? "255, 151, 2" : "28, 167, 255"}, ${
              (isDark ? 0.18 : 0.075) * (1 - distance / limit)
            })`
            context.lineWidth = isDark ? 0.85 : 0.55
            context.moveTo(nodeX, nodeY)
            context.lineTo(nextX, nextY)
            context.stroke()
          }
        }

        const pulse = 0.65 + Math.sin(time * 0.0015 + node.phase) * 0.35
        const nodeGlow = context.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, isDark ? 34 : 22)
        nodeGlow.addColorStop(0, `rgba(${nodeColor}, ${(isDark ? 0.58 : 0.3) * pulse})`)
        nodeGlow.addColorStop(0.34, `rgba(${nodeColor}, ${(isDark ? 0.18 : 0.09) * pulse})`)
        nodeGlow.addColorStop(1, `rgba(${nodeColor}, 0)`)
        context.fillStyle = nodeGlow
        context.fillRect(nodeX - 36, nodeY - 36, 72, 72)

        context.beginPath()
        context.fillStyle = `rgba(${nodeColor}, ${isDark ? 0.9 : 0.55})`
        context.arc(nodeX, nodeY, isDark ? 2.4 : 1.8, 0, Math.PI * 2)
        context.fill()
      }

      for (let line = 0; line < 7; line += 1) {
        const waveY = height * (isMobile ? 0.74 : 0.78) + line * (isMobile ? 8 : 11)
        context.beginPath()
        context.strokeStyle = `rgba(${isDark ? "28, 167, 255" : "28, 167, 255"}, ${
          (isDark ? 0.07 : 0.045) * (1 - line / 8) * intensity
        })`
        context.lineWidth = 0.75
        for (let x = -40; x <= width + 40; x += 18) {
          const y = waveY + Math.sin(x * 0.011 + time * 0.00042 + line * 0.6) * (isMobile ? 8 : 16)
          if (x === -40) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.stroke()
      }

      animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    animationFrame = window.requestAnimationFrame(draw)

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("pointerleave", handlePointerLeave)
    window.addEventListener("m2-theme-change", handleThemeChange)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerleave", handlePointerLeave)
      window.removeEventListener("m2-theme-change", handleThemeChange)
    }
  }, [prefersReducedMotion])

  if (!shouldRender || prefersReducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.82, 1, 0.9], y: [0, -5, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </motion.div>
  )
}
