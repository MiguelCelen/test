<template>
  <div class="titel">
    <canvas ref="canvas"></canvas>
    <div v-if="showSubtitle" class="subtitle">
      <p>The farthest journey in human history</p>
      <button @click="$emit('klaar')">→</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref(null)
const showSubtitle = ref(false)
let particles = []
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
let animationId = null

function generateParticles(ctx, font) {
  particles = []
  const size = Math.min(window.innerWidth * 0.15, 190)
  const y = window.innerHeight / 2 - size * 0.1

  ctx.font = `800 ${size}px Bricolage Grotesque`
  ctx.fillStyle = 'white'
  ctx.textAlign = 'center'
  ctx.fillText('VOYAGER I', window.innerWidth / 2, y)

  const imageData = ctx.getImageData(0, 0, window.innerWidth, window.innerHeight)
  const data = imageData.data
  const step = window.innerWidth < 700 ? 4 : 5

  for (let i = 0; i < data.length; i += step * 4) {
    if (data[i + 3] > 128) {
      const idx = i / 4
      const px = idx % window.innerWidth
      const py = Math.floor(idx / window.innerWidth)
      const dist = Math.max(window.innerWidth, window.innerHeight) * (0.4 + Math.random() * 0.8)
      const angle = Math.random() * Math.PI * 2

      particles.push({
        x: window.innerWidth / 2 + Math.cos(angle) * dist,
        y: window.innerHeight / 2 + Math.sin(angle) * dist,
        targetX: px,
        targetY: py,
        vx: 0,
        vy: 0,
        r: 0.9 + Math.random() * 1.3,
        delay: Math.random() * 1600,
        phase: Math.random() * Math.PI * 2,
        isGold: Math.random() < 0.12
      })
    }
  }
}

function animate(ctx, startTime) {
  const time = Date.now() - startTime

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

  particles.forEach((p, i) => {
    if (time < p.delay) return

    const t = (time - p.delay) * 0.001
    const dx = p.targetX - p.x
    const dy = p.targetY - p.y

    p.vx += dx * 0.012
    p.vy += dy * 0.012

    const dist = Math.hypot(mouse.x - p.x, mouse.y - p.y)
    if (dist < 110) {
      const force = (110 - dist) / 110 * 3.2
      p.vx -= (p.x - mouse.x) / dist * force
      p.vy -= (p.y - mouse.y) / dist * force
    }

    p.vx *= 0.88
    p.vy *= 0.88

    p.x += p.vx
    p.y += p.vy

    const floatX = Math.sin(t / 900 + p.phase) * 1.2
    const floatY = Math.cos(t / 1100 + p.phase) * 1.2

    const opacity = 0.55 + Math.sin(t / 500 + p.phase) * 0.35
    ctx.fillStyle = p.isGold
      ? `rgba(245,197,66,${opacity})`
      : `rgba(240,244,255,${opacity})`

    ctx.beginPath()
    ctx.arc(p.x + floatX, p.y + floatY, p.r, 0, Math.PI * 2)
    ctx.fill()
  })

  if (time > 3400) {
    showSubtitle.value = true
  }

  animationId = requestAnimationFrame(() => animate(ctx, startTime))
}

function handleMouseMove(e) {
  mouse = { x: e.clientX, y: e.clientY }
}

function handleKeydown(e) {
  if (e.key === 'Enter') $emit('klaar')
}

onMounted(async () => {
  const c = canvas.value
  c.width = window.innerWidth * window.devicePixelRatio
  c.height = window.innerHeight * window.devicePixelRatio
  c.style.width = window.innerWidth + 'px'
  c.style.height = window.innerHeight + 'px'

  const ctx = c.getContext('2d')
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

  await new Promise(r => setTimeout(r, 100))

  generateParticles(ctx, null)
  const startTime = Date.now()
  animate(ctx, startTime)

  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', () => generateParticles(ctx, null))
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.titel {
  position: fixed;
  inset: 0;
  z-index: 30;
}

canvas {
  display: block;
  background: radial-gradient(ellipse at 50% 55%, #111826, #04060c 70%);
}

.subtitle {
  position: fixed;
  bottom: 11vh;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  animation: fadeIn 1.2s ease;
}

p {
  font-family: "Chakra Petch", ui-monospace;
  font-size: clamp(12px, 1.6vw, 18px);
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #f2f2f2;
  margin: 0 0 18px 0;
}

button {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1px solid #f5c542;
  background: transparent;
  color: #f5c542;
  font-family: "Chakra Petch", ui-monospace;
  font-size: 13px;
  letter-spacing: .1em;
  cursor: pointer;
  box-shadow: 0 0 18px rgba(245,197,66,.35);
  animation: pulse 2.4s ease-in-out infinite;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.07); }
}
</style>
