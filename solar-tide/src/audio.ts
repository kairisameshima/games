let context: AudioContext | undefined
let volume: GainNode, wind: GainNode, filter: BiquadFilterNode
let enabled = true

export function startAudio(): void {
  if (!enabled) return
  if (context) {
    void context.resume()
    return
  }
  context = new AudioContext()
  volume=context.createGain()
  volume.gain.value=.48
  volume.connect(context.destination)
  const buffer=context.createBuffer(1,context.sampleRate*3,context.sampleRate)
  const samples=buffer.getChannelData(0)
  for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1
  const noise=context.createBufferSource()
  noise.buffer=buffer
  noise.loop=true
  filter=context.createBiquadFilter()
  filter.type='lowpass'
  wind=context.createGain()
  wind.gain.value=0
  noise.connect(filter).connect(wind).connect(volume)
  noise.start()
}

export function toggleSound(): boolean {
  enabled=!enabled
  if(enabled) startAudio()
  if(context) volume.gain.setTargetAtTime(enabled?.48:0,context.currentTime,.03)
  return enabled
}

export function windSpeed(speed: number): void {
  if(!context) return
  filter.frequency.setTargetAtTime(220+speed*12,context.currentTime,.16)
  wind.gain.setTargetAtTime(speed*.004,context.currentTime,.09)
}

export function chime(notes: number[]): void {
  if(!context || !enabled) return
  for(const [i,hz] of notes.entries()) {
    const start=context.currentTime+i*.108
    const voice=context.createOscillator(), envelope=context.createGain()
    voice.type='sine'
    voice.frequency.value=hz
    envelope.gain.setValueAtTime(.0001,start)
    envelope.gain.exponentialRampToValueAtTime(.26,start+.016)
    envelope.gain.exponentialRampToValueAtTime(.0001,start+1.25)
    voice.connect(envelope).connect(volume)
    voice.start(start); voice.stop(start+1.3)
  }
}
