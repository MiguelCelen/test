<template>
  <Hud :hoofdstukken="hoofdstukken" :huidig="huidig" :menuActief="menuActief" @ga="ga" />
  <p v-if="fout" class="serverfout" role="alert">{{ fout }}</p>
  <Transition name="scherm">
    <div :key="huidig" class="laag">
      <Titel v-if="huidig === 'titel'" />
      <Start v-else-if="huidig === 'start'" />
      <Countdown v-else-if="huidig === 'countdown'" />
      <Raket v-else-if="huidig === 'lancering' || huidig === 'klim'" />
      <Sonde v-else-if="huidig === 'scheiding' || huidig === 'sonde'" />
      <Archief v-else-if="huidig === 'archief1' || huidig === 'archief2' || huidig === 'archief3'" />
      <Aarde v-else-if="huidig === 'aarde'" />
      <Baan v-else-if="huidig === 'baan' || huidig === 'baan2'" />
      <Planeet v-else-if="huidig === 'jupiter' || huidig === 'saturnus'" />
      <Onderweg v-else-if="huidig === 'onderweg'" />
      <Bericht v-else-if="huidig === 'bericht'" />
      <Verzonden v-else-if="huidig === 'verzonden'" />
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from './api'
import Hud from './components/Hud.vue'
import Titel from './components/Titel.vue'
import Start from './components/Start.vue'
import Countdown from './components/Countdown.vue'
import Raket from './components/Raket.vue'
import Sonde from './components/Sonde.vue'
import Archief from './components/Archief.vue'
import Aarde from './components/Aarde.vue'
import Baan from './components/Baan.vue'
import Planeet from './components/Planeet.vue'
import Onderweg from './components/Onderweg.vue'
import Bericht from './components/Bericht.vue'
import Verzonden from './components/Verzonden.vue'

const hoofdstukken = ref([
  { id: 'titel', title: 'Titel', num: '01' },
  { id: 'start', title: 'Start', num: '02' },
  { id: 'countdown', title: 'Countdown', num: '03' },
  { id: 'lancering', title: 'Lancering', num: '04' },
  { id: 'klim', title: 'Klim', num: '05' },
  { id: 'scheiding', title: 'Scheiding', num: '06' },
  { id: 'sonde', title: 'De sonde', num: '07' },
  { id: 'archief1', title: 'Archief 1', num: '08' },
  { id: 'archief2', title: 'Archief 2', num: '09' },
  { id: 'archief3', title: 'Archief 3', num: '10' },
  { id: 'aarde', title: 'Aarde en sonde', num: '11' },
  { id: 'baan', title: 'Baan', num: '12' },
  { id: 'jupiter', title: 'Jupiter', num: '12.1' },
  { id: 'baan2', title: 'Baan naar Saturnus', num: '12.2' },
  { id: 'saturnus', title: 'Saturnus', num: '12.3' },
  { id: 'onderweg', title: 'Nog altijd onderweg', num: '13' },
  { id: 'bericht', title: 'Bericht sturen', num: '14' },
  { id: 'verzonden', title: 'Bericht onderweg', num: '15' }
])

const huidig = ref('titel')
const menuActief = ref(true)
const raketTeller = ref(0)
const vanCountdown = ref(false)
const sondeCamera = ref(null)
const voyager = ref(null)
const berichten = ref([])
const fout = ref(null)

function ga(id) {
  menuActief.value = false
  huidig.value = id
}

function volgende() {
  const index = hoofdstukken.value.findIndex(ch => ch.id === huidig.value)
  if (index < hoofdstukken.value.length - 1) {
    huidig.value = hoofdstukken.value[index + 1].id
  }
}

function begin(metGeluid = false) {
  huidig.value = 'countdown'
}

async function ververs() {
  try {
    berichten.value = await api.berichten()
    fout.value = null
  } catch (e) {
    fout.value = 'Kan de API niet bereiken. Draait de server?'
  }
}

function bijVerzonden(bericht) {
  berichten.value.unshift(bericht)
}

async function intrekken(id) {
  try {
    await api.trekIn(id)
    berichten.value = berichten.value.filter(b => b.id !== id)
  } catch (e) {
    fout.value = 'Kan bericht niet intrekken.'
  }
}

onMounted(async () => {
  try {
    voyager.value = await api.voyager()
  } catch (e) {
    fout.value = 'Kan de API niet bereiken. Draait de server?'
  }
  await ververs()
})
</script>

<style>
html, body {
  overflow: hidden;
  height: 100%;
}
</style>

<style scoped>
.laag {
  position: fixed;
  inset: 0;
}

.scherm-enter-active,
.scherm-leave-active {
  transition: opacity 1.1s ease;
}

.scherm-enter-from,
.scherm-leave-to {
  opacity: 0;
}
</style>
