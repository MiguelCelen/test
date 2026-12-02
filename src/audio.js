let audioContext, mainGain, rumbleGain

export function startAudio() {
  if (audioContext) return true
  const ctx = window.AudioContext || window.webkitAudioContext
  if (!ctx) return false

  audioContext = new ctx()
  mainGain = audioContext.createGain()
  mainGain.gain.setValueAtTime(0, audioContext.currentTime)
  mainGain.gain.linearRampToValueAtTime(0.9, audioContext.currentTime + 2)
  mainGain.connect(audioContext.destination)

  const osc1 = audioContext.createOscillator()
  osc1.frequency.value = 55
  const gain1 = audioContext.createGain()
  gain1.gain.value = 0.12
  osc1.connect(gain1)
  gain1.connect(mainGain)
  osc1.start()

  const osc2 = audioContext.createOscillator()
  osc2.frequency.value = 82.4
  const gain2 = audioContext.createGain()
  gain2.gain.value = 0.07
  osc2.connect(gain2)
  gain2.connect(mainGain)
  osc2.start()

  const osc3 = audioContext.createOscillator()
  osc3.frequency.value = 110.3
  const gain3 = audioContext.createGain()
  gain3.gain.value = 0.04
  osc3.connect(gain3)
  gain3.connect(mainGain)
  osc3.start()

  const bufferSize = audioContext.sampleRate * 2
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
  const data = buffer.getChannelData(0)
  let lastSample = 0
  for (let i = 0; i < bufferSize; i++) {
    lastSample = (lastSample + 0.02 * (Math.random() * 2 - 1)) / 1.02
    data[i] = lastSample * 3.5
  }

  const noiseSource = audioContext.createBufferSource()
  noiseSource.buffer = buffer
  noiseSource.loop = true

  const lowpass = audioContext.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.value = 220

  rumbleGain = audioContext.createGain()
  rumbleGain.gain.setValueAtTime(0, audioContext.currentTime)

  noiseSource.connect(lowpass)
  lowpass.connect(rumbleGain)
  rumbleGain.connect(mainGain)
  noiseSource.start()

  return true
}

export function zetRumble(niveau) {
  if (!audioContext) return
  rumbleGain.gain.setTargetAtTime(Math.min(1, niveau) * 1.6, audioContext.currentTime, 0.1)
}

export function zetStil(stil) {
  if (!audioContext) return
  mainGain.gain.setTargetAtTime(stil ? 0 : 0.9, audioContext.currentTime, 0.2)
}
