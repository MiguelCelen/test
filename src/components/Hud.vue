<template>
  <div class="hud">
    <button class="menu" @click="isOpen = !isOpen" :style="{ opacity: menuActief ? 1 : 0, pointerEvents: menuActief ? 'auto' : 'none' }">
      {{ isOpen ? 'Sluit' : 'Menu' }}
      <div class="dot"></div>
    </button>
    <Transition name="menu">
      <nav v-if="isOpen" aria-label="Hoofdstukken" class="panel">
        <button v-for="item in hoofdstukken" :key="item.id" @click="$emit('ga', item.id); isOpen = false" :class="{ actief: huidig === item.id }">
          <span class="num">{{ item.num }}</span>{{ item.title }}
        </button>
        <div class="label">test</div>
      </nav>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps({
  hoofdstukken: { type: Array, default: () => [] },
  huidig: String,
  menuActief: { type: Boolean, default: true }
})
defineEmits(['ga'])
const isOpen = ref(false)
</script>

<style scoped>
.hud { position: fixed; top: 24px; left: max(20px, 3vw); right: max(20px, 3vw); z-index: 60; display: flex; justify-content: space-between; align-items: center; pointer-events: none; }
.menu { position: relative; width: 62px; height: 62px; border-radius: 50%; border: 1px solid #f5c542; background: rgba(35, 41, 50, 0.25); color: #f5c542 !important; font-family: "Chakra Petch", ui-monospace; font-weight: 400; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 18px rgba(245, 197, 66, 0.35), inset 0 0 12px rgba(245, 197, 66, 0.2); pointer-events: auto; transition: opacity 0.3s; }
.dot { position: absolute; width: 5px; height: 5px; background: #f5c542; border-radius: 50%; right: 6px; bottom: 6px; animation: orbit 6s linear infinite; transform-origin: 25px 25px; }
@keyframes orbit { from { transform: rotate(0deg) translateX(25px); } to { transform: rotate(360deg) translateX(25px); } }
.panel { position: fixed; inset: 0; z-index: 55; background: rgba(35, 41, 50, 0.96); display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 90px max(24px, 14vw); overflow-y: auto; gap: 6px; }
.panel button { background: none; border: none; color: #f2f2f2; font-family: "Chakra Petch", ui-monospace; font-weight: 400; font-size: clamp(16px, 2.6vw, 26px); letter-spacing: 0.1em; text-transform: uppercase; display: flex; align-items: center; gap: 18px; padding: 6px 12px; cursor: pointer; }
.label { color: #f2f2f2; font-family: "Chakra Petch", ui-monospace; font-weight: 400; font-size: clamp(16px, 2.6vw, 26px); letter-spacing: 0.1em; text-transform: uppercase; padding: 6px 12px; }
.panel button:hover, .panel button.actief { color: #f5c542; }
.num { color: #f5c542; font-size: 12px; min-width: 2.6em; }
.menu-enter-active, .menu-leave-active { transition: opacity 0.35s; }
.menu-enter-from, .menu-leave-to { opacity: 0; }
</style>
