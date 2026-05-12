let audioContext: AudioContext | null = null

function getAudioContext() {
  if (!audioContext) {
    audioContext = new AudioContext()
  }
  if (audioContext.state === 'suspended') {
    void audioContext.resume()
  }
  return audioContext
}

function playTone(frequency: number, duration: number, startGain: number, type: OscillatorType = 'sine') {
  const ctx = getAudioContext()
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  const now = ctx.currentTime

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, now)
  gain.gain.setValueAtTime(startGain, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(now)
  oscillator.stop(now + duration)
}

export function playYearAdvance() {
  playTone(760, 0.04, 0.08)
}

export function playDeath() {
  playTone(120, 0.2, 0.12)
}

export function playRebirth() {
  const ctx = getAudioContext()
  const notes = [360, 480, 640]
  notes.forEach((frequency, index) => {
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    const start = ctx.currentTime + index * 0.045
    const end = start + 0.09

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(frequency, start)
    gain.gain.setValueAtTime(0.07, start)
    gain.gain.exponentialRampToValueAtTime(0.001, end)

    oscillator.connect(gain)
    gain.connect(ctx.destination)
    oscillator.start(start)
    oscillator.stop(end)
  })
}
