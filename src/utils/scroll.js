import { ref, onMounted, onUnmounted } from 'vue'

export function gebruikScroll(snelheid = 0.0007, bijEinde = null) {
  const voortgang = ref(0)
  const glad = ref(0)
  let eindeTeller = null

  const handleWheel = (e) => {
    e.preventDefault()
    if (voortgang.value < 1) {
      voortgang.value = Math.max(0, Math.min(1, voortgang.value + e.deltaY * snelheid))
    }
    if (voortgang.value === 1 && bijEinde && !eindeTeller) {
      eindeTeller = setTimeout(() => {
        bijEinde()
        eindeTeller = null
      }, 900)
    }
  }

  let lastY = 0
  const handleTouchStart = (e) => {
    lastY = e.touches[0].clientY
  }

  const handleTouchMove = (e) => {
    const deltaY = e.touches[0].clientY - lastY
    if (voortgang.value < 1) {
      voortgang.value = Math.max(0, Math.min(1, voortgang.value - deltaY * snelheid * 3))
    }
    lastY = e.touches[0].clientY
    if (voortgang.value === 1 && bijEinde && !eindeTeller) {
      eindeTeller = setTimeout(() => {
        bijEinde()
        eindeTeller = null
      }, 900)
    }
  }

  const handleKeydown = (e) => {
    if (voortgang.value < 1) {
      if (e.key === 'ArrowDown') {
        voortgang.value = Math.max(0, Math.min(1, voortgang.value + 0.04))
      } else if (e.key === 'ArrowUp') {
        voortgang.value = Math.max(0, Math.min(1, voortgang.value - 0.04))
      }
    }
    if (voortgang.value === 1 && bijEinde && !eindeTeller) {
      eindeTeller = setTimeout(() => {
        bijEinde()
        eindeTeller = null
      }, 900)
    }
  }

  onMounted(() => {
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('keydown', handleKeydown, { passive: true })

    const animate = () => {
      glad.value += (voortgang.value - glad.value) * 0.08
      requestAnimationFrame(animate)
    }
    animate()
  })

  onUnmounted(() => {
    window.removeEventListener('wheel', handleWheel)
    window.removeEventListener('touchstart', handleTouchStart)
    window.removeEventListener('touchmove', handleTouchMove)
    window.removeEventListener('keydown', handleKeydown)
    if (eindeTeller) {
      clearTimeout(eindeTeller)
    }
  })

  return { voortgang, glad }
}

