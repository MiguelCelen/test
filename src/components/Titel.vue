<template>
  <div class="titel">
    <canvas ref="canvas"></canvas>
    <div v-if="showSubtitle" class="subtitle">
      <p>The farthest journey in human history</p>
      <div class="button-group">
        <span>Druk op enter</span>
        <button @click="$emit('klaar')">→</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const canvas = ref(null)
const showSubtitle = ref(false)
let particles = [], mouse = { x: innerWidth / 2, y: innerHeight / 2 }, animationId

function generateParticles(ctx, dpr) {
  particles = []
  const size = Math.min(innerWidth * 0.11, 120), y = innerHeight * 0.42, step = innerWidth < 700 ? 12 : 14
  ctx.font = `800 ${size}px Bricolage Grotesque`
  ctx.fillStyle = 'white'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('VOYAGER I', innerWidth / 2, y)
  const data = ctx.getImageData(0, 0, innerWidth * dpr, innerHeight * dpr).data
  for (let i = 0; i < data.length; i += step * 4) {
    if (data[i + 3] > 128) {
      const idx = i / 4, px = (idx % (innerWidth * dpr)) / dpr, py = Math.floor(idx / (innerWidth * dpr)) / dpr
      const dist = Math.max(innerWidth, innerHeight) * (0.4 + Math.random() * 0.8)
      const angle = Math.random() * Math.PI * 2
      particles.push({
        x: innerWidth / 2 + Math.cos(angle) * dist,
        y: innerHeight / 2 + Math.sin(angle) * dist,
        targetX: px, targetY: py, vx: 0, vy: 0,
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
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  particles.forEach(p => {
    if (time < p.delay) return
    const t = (time - p.delay) * 0.001, dx = p.targetX - p.x, dy = p.targetY - p.y
    p.vx += dx * 0.012; p.vy += dy * 0.012
    const dist = Math.hypot(mouse.x - p.x, mouse.y - p.y)
    if (dist < 110) {
      const force = (110 - dist) / 110 * 3.2
      p.vx -= (p.x - mouse.x) / dist * force
      p.vy -= (p.y - mouse.y) / dist * force
    }
    p.vx *= 0.88; p.vy *= 0.88; p.x += p.vx; p.y += p.vy
    const floatX = Math.sin(t / 900 + p.phase) * 1.2, floatY = Math.cos(t / 1100 + p.phase) * 1.2
    const opacity = 0.55 + Math.sin(t / 500 + p.phase) * 0.35
    ctx.fillStyle = p.isGold ? `rgba(245,197,66,${opacity})` : `rgba(240,244,255,${opacity})`
    ctx.beginPath(); ctx.arc(p.x + floatX, p.y + floatY, p.r, 0, Math.PI * 2); ctx.fill()
  })
  if (time > 3400) showSubtitle.value = true
  animationId = requestAnimationFrame(() => animate(ctx, startTime))
}

onMounted(async () => {
  const c = canvas.value, dpr = devicePixelRatio
  c.width = innerWidth * dpr; c.height = innerHeight * dpr
  c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'
  const ctx = c.getContext('2d'); ctx.scale(dpr, dpr)
  await new Promise(r => setTimeout(r, 100))
  generateParticles(ctx, dpr)
  animate(ctx, Date.now())
  const handleMouseMove = e => { mouse = { x: e.clientX, y: e.clientY } }
  const handleKeydown = e => { if (e.key === 'Enter') $emit('klaar') }
  const handleResize = () => generateParticles(ctx, dpr)
  addEventListener('mousemove', handleMouseMove)
  addEventListener('keydown', handleKeydown)
  addEventListener('resize', handleResize)
  onUnmounted(() => {
    cancelAnimationFrame(animationId)
    removeEventListener('mousemove', handleMouseMove)
    removeEventListener('keydown', handleKeydown)
    removeEventListener('resize', handleResize)
  })
})
</script>

<style scoped>
.titel { position: fixed; inset: 0; z-index: 30; }
canvas { display: block; background: radial-gradient(ellipse at 50% 55%, #111826, #04060c 70%); }
.subtitle { position: fixed; bottom: 11vh; left: 50%; transform: translateX(-50%); text-align: center; animation: fadeIn 1.2s; }
p { font-family: "Chakra Petch", ui-monospace; font-size: clamp(12px, 1.6vw, 18px); letter-spacing: .14em; text-transform: uppercase; color: #f2f2f2; margin: 0 0 18px; }
.button-group { display: flex; align-items: center; justify-content: center; gap: 20px; }
.button-group span { font-family: "Chakra Petch", ui-monospace; font-size: 14px; letter-spacing: .1em; text-transform: uppercase; color: #f2f2f2; }
button { width: 54px; height: 54px; border-radius: 50%; border: 1px solid #f5c542; background: 0; color: #f5c542; font-family: "Chakra Petch", ui-monospace; font-size: 13px; letter-spacing: .1em; cursor: pointer; box-shadow: 0 0 18px rgba(245,197,66,.35); animation: pulse 2.4s infinite; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.07); } }
</style>
