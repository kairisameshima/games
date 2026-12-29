import type { Shift, ShiftEvent } from './shift'
import type { Cue } from './stage'

/** How loud every track should come out, whatever level it was mastered at. */
const musicLoudness = -20.8
const effectLevel = 1.35
/** Band-passing noise throws most of it away; this puts it back level with the tones. */
const hissGain = 3.2
/** Music drops behind a low-pass while the player is under the desk. */
const openCutoff = 18000
const coveredCutoff = 520

/** The loop is `bars` long inside a file of `total` bars; `loudness` is the file's own, in LUFS. */
interface Track { file: string; bars: number; total: number; tempo: number; loudness: number; from?: number }

// music/soundtrack.py renders all but the first file, and prints these figures.
const tracks = {
  bullpen:{file:'closing-bell.mp3',bars:32,total:48,tempo:150,loudness:-7.2},
  suite:{file:'closing-bell.mp3',bars:16,total:48,tempo:150,from:32,loudness:-7.2},
  roadshow:{file:'roadshow.mp3',bars:32,total:34,tempo:160,loudness:-10.9},
  dinner:{file:'dinner.mp3',bars:32,total:34,tempo:126,loudness:-10.9},
  offsite:{file:'offsite.mp3',bars:32,total:34,tempo:144,loudness:-11.3},
  closing:{file:'closing.mp3',bars:32,total:34,tempo:152,loudness:-11.6},
  boss:{file:'boss.mp3',bars:24,total:26,tempo:165,loudness:-11.2},
} satisfies Record<string,Track>
/** Silence every MP3 encoder puts first. Safari keeps it, and would play it at each loop. */
const encoderDelay = 1105/44100
type TrackName = keyof typeof tracks

const scores: Record<string,TrackName> = {
  bullpen:'bullpen',corner:'suite',checkin:'roadshow',walkway:'roadshow',escalator:'roadshow',chase:'roadshow',cabin:'roadshow',
  dining:'dinner',courses:'dinner',kitchen:'dinner',lift:'offsite',piste:'offsite',pursuit:'offsite',
  elevator:'closing',penthouse:'closing',helipad:'closing',ending:'suite',
}
/** How far the tape slows while the action does. */
const dragRate = .6
/** Seconds between heartbeats on the last point of reputation. */
const heartbeat = .92

interface Tone { from: number; to?: number; seconds: number; level: number; type?: OscillatorType; delay?: number }
interface Hiss { from: number; to: number; seconds: number; level: number; width?: number; delay?: number; type?: BiquadFilterType }

/** Every effect is built from filtered noise and swept tones, so nothing needs loading. */
export class Sound {
  muted = false
  private context?: AudioContext
  private master?: GainNode
  private effects?: GainNode
  private echo?: GainNode
  private music?: GainNode
  private filter?: BiquadFilterNode
  private noise?: AudioBuffer
  private readonly songs = new Map<string,Promise<AudioBuffer>>()
  private playing?: { source: AudioBufferSourceNode; gain: GainNode; name: TrackName }
  private wanted?: TrackName
  private paused = false
  private pan = 0
  private lastKey = 0
  private lastPulse = 0
  private ducked = false

  enable(): void {
    if (!this.context && window.AudioContext) this.build(new AudioContext())
    if (!this.paused && this.context?.state==='suspended') void this.context.resume()
  }

  private build(context: AudioContext): void {
    this.context = context
    const limiter = context.createDynamicsCompressor()
    limiter.threshold.value = -14
    limiter.ratio.value = 5
    limiter.attack.value = .004
    limiter.release.value = .16
    limiter.connect(context.destination)
    this.master = context.createGain()
    this.master.gain.value = Number(!this.muted)
    this.master.connect(limiter)
    this.effects = context.createGain()
    this.effects.gain.value = effectLevel
    this.effects.connect(this.master)
    this.filter = context.createBiquadFilter()
    this.filter.type = 'lowpass'
    this.filter.frequency.value = openCutoff
    this.music = context.createGain()
    this.music.gain.value = 1
    this.music.connect(this.filter).connect(this.master)
    this.noise = context.createBuffer(1,context.sampleRate,context.sampleRate)
    const samples = this.noise.getChannelData(0)
    for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1
    // A short decaying burst of noise is a serviceable small room.
    const room = context.createConvolver()
    const tail = context.createBuffer(2,context.sampleRate*.9,context.sampleRate)
    for (let channel=0;channel<2;channel++) {
      const data = tail.getChannelData(channel)
      for (let i=0;i<data.length;i++) data[i] = (Math.random()*2-1)*(1-i/data.length)**3.4
    }
    room.buffer = tail
    this.echo = context.createGain()
    this.echo.gain.value = .16
    this.echo.connect(room).connect(this.master)
  }

  toggle(): void {
    this.muted = !this.muted
    this.enable()
    if (this.context) this.master?.gain.setTargetAtTime(Number(!this.muted),this.context.currentTime,.02)
  }

  pause(paused: boolean): void {
    this.paused = paused
    if (paused) void this.context?.suspend()
    else void this.context?.resume()
  }

  /** Crossfades to a location's music, to the boss theme, or to silence. */
  score(place?: string,boss = false): void {
    this.paused = false
    this.enable()
    const name = boss ? 'boss' : place ? scores[place] : undefined
    this.wanted = name
    if (name!==this.playing?.name || !name) this.fade()
    if (name && name!==this.playing?.name) void this.begin(name)
  }

  private fade(): void {
    const {playing,context} = this
    if (!playing || !context) return
    playing.gain.gain.setTargetAtTime(0,context.currentTime,.18)
    playing.source.stop(context.currentTime+1)
    this.playing = undefined
  }

  private async begin(name: TrackName): Promise<void> {
    const {context,music} = this
    if (!context || !music) return
    const track: Track = tracks[name]
    // Decoded audio is large, so only this track and the next boss fight's are kept.
    for (const file of this.songs.keys()) if (file!==track.file && file!==tracks.boss.file) this.songs.delete(file)
    try {
      const buffer = await this.song(context,track.file)
      if (this.wanted!==name || this.playing?.name===name) return
      const bar = 240/track.tempo
      const source = context.createBufferSource()
      source.buffer = buffer
      source.loop = true
      const untrimmed = buffer.duration-track.total*bar>encoderDelay*.8
      source.loopStart = (track.from ?? 0)*bar+(untrimmed ? encoderDelay : 0)
      source.loopEnd = source.loopStart+track.bars*bar
      const gain = context.createGain()
      gain.gain.value = 0
      gain.gain.setTargetAtTime(10**((musicLoudness-track.loudness)/20),context.currentTime,.12)
      source.connect(gain).connect(music)
      source.start(0,source.loopStart)
      this.playing = {source,gain,name}
      // The boss theme has to be ready the moment its owner walks in.
      if (name!=='boss') await this.song(context,tracks.boss.file)
    } catch (error) {
      console.warn('Music could not be loaded',error)
    }
  }

  private song(context: AudioContext,file: string): Promise<AudioBuffer> {
    let song = this.songs.get(file)
    if (!song) {
      song = load(context,file)
      this.songs.set(file,song)
      song.catch(()=>this.songs.delete(file))
    }
    return song
  }

  /** A stab for a freeze-frame introduction. */
  sting(boss: boolean): void {
    if (!this.context || this.muted) return
    this.pan = 0
    this.thump(boss ? 62 : 90,.7,1)
    this.hiss({from:5200,to:500,seconds:.5,level:.3,width:.5})
    for (const [i,note] of (boss ? [147,175,220,294] : [220,277,330,440]).entries()) {
      this.tone({from:note,seconds:boss ? .9 : .5,level:.2,type:'sawtooth',delay:i*.012})
    }
  }

  /** Lowers the music under a cutscene. */
  duck(low: boolean): void {
    this.ducked = low
    if (this.context) this.music?.gain.setTargetAtTime(low ? .45 : 1,this.context.currentTime,.25)
  }

  /** Tracks the player's state between events. `dragging` is slow motion. */
  follow(shift: Shift,dragging: boolean): void {
    const {context,filter} = this
    if (!context || !filter) return
    this.playing?.source.playbackRate.setTargetAtTime(dragging ? dragRate : 1,context.currentTime,dragging ? .05 : .12)
    // The band steps back while the camera travels and comes in with each fight.
    if (!this.ducked) this.music?.gain.setTargetAtTime(shift.fighting ? 1 : .74,context.currentTime,.3)
    this.pulse(shift)
    const cutoff = shift.special ? 900 : shift.covered ? coveredCutoff : openCutoff
    filter.frequency.setTargetAtTime(cutoff,context.currentTime,.07)
    // Typing: one clack per keystroke while slides are being rebuilt.
    if (!shift.covered || shift.ammo===6) return
    const key = Math.floor(shift.time*15)
    if (key===this.lastKey) return
    this.lastKey = key
    this.pan = Math.sin(key*2.1)*.3
    this.hiss({from:2600+key*331%1500,to:1500,seconds:.022,level:.26,width:1.6})
    this.tone({from:190+key*47%60,seconds:.018,level:.12,type:'square'})
  }

  private pulse(shift: Shift): void {
    if (shift.life!==1) return
    const count = Math.floor(shift.time/heartbeat)
    if (count===this.lastPulse) return
    this.lastPulse = count
    this.pan = 0
    this.thump(74,.16,.8)
    this.thump(62,.2,.6,.2)
  }

  cue(cue: Cue): void {
    if (!this.context || this.muted) return
    this.pan = 0
    switch (cue) {
      case 'burst':
        this.thump(104,.32,1)
        this.hiss({from:1500,to:220,seconds:.24,level:.6,width:.5})
        // Both leaves knock against their stops.
        this.thump(170,.1,.5,.3)
        this.thump(150,.1,.4,.36)
        break
      case 'slide': this.hiss({from:620,to:2100,seconds:.8,level:.34,width:1.2}); break
      case 'engine':
        this.tone({from:52,to:124,seconds:1.6,level:.24,type:'sawtooth'})
        this.tone({from:78,to:187,seconds:1.6,level:.12,type:'square'})
        this.hiss({from:240,to:1100,seconds:1.5,level:.18})
        break
      case 'bell': this.chime([1047,1319],.16,.26); break
    }
  }

  hear(event: ShiftEvent,x: number): void {
    if (!this.context || this.muted) return
    this.pan = Math.max(-.8,Math.min(.8,(x/innerWidth*2-1)*.8))
    switch (event.type) {
      case 'shot': this.flick(event.document); break
      case 'empty': this.tick(1100); this.tick(800,.05); break
      case 'hit': this.smack(event.zone==='head',event.document===2); break
      case 'out': this.knockout(event.zone,event.document,event.enemy.kind==='boss'); break
      case 'blocked':
        this.tone({from:740,to:700,seconds:.16,level:.3,type:'square'})
        this.tone({from:1130,to:1080,seconds:.22,level:.22,type:'triangle'})
        this.hiss({from:3200,to:2400,seconds:.05,level:.4})
        break
      case 'unguarded':
        this.hiss({from:5200,to:900,seconds:.32,level:.45,width:.5})
        for (let i=0;i<5;i++) this.tone({from:900+i*370,to:700+i*300,seconds:.1,level:.16,type:'triangle',delay:.02+i*.035})
        this.thump(150,.2,.7)
        break
      case 'aim': this.tone({from:event.enemy.heavy ? 180 : 420,to:event.enemy.heavy ? 420 : 760,seconds:.22,level:.26,type:'triangle'}); break
      case 'throw': this.hiss({from:500,to:event.flight.heavy ? 900 : 1900,seconds:.34,level:event.flight.heavy ? 1 : .8,width:1.2}); break
      case 'rejected':
        this.hiss({from:3600,to:1300,seconds:.09,level:.6})
        if (event.flight.health<=0) this.chime([988,1480],.045,.2)
        else this.thump(190,.1,.6)
        break
      case 'hurt':
        this.thump(120,.34,1)
        this.hiss({from:1800,to:300,seconds:.24,level:.5,width:.6})
        this.tone({from:196,to:92,seconds:.42,level:.32,type:'sawtooth'})
        this.tone({from:208,to:98,seconds:.42,level:.26,type:'sawtooth'})
        break
      case 'dodged':
        this.hiss({from:1900,to:340,seconds:.26,level:.9,width:1})
        if (event.perfect) this.chime([784,988,1175,1568],.04,.2)
        break
      case 'loaded':
        this.thump(210,.09,.8)
        this.hiss({from:1600,to:600,seconds:.05,level:.7})
        this.chime([660,990],.05,.18,.06)
        break
      case 'pickup': this.chime(event.kind==='espresso' ? [523,784,1047,1568,2093] : [659,880,1319],.05,.26); break
      case 'charged': this.chime([392,523,659,784,1047],.055,.2); break
      case 'special':
        this.tone({from:110,to:880,seconds:.6,level:.16,type:'sawtooth'})
        this.hiss({from:300,to:6000,seconds:.66,level:.3,width:.7})
        for (let i=0;i<9;i++) this.hiss({from:900,to:3400,seconds:.12,level:.24,delay:.2+i*.075})
        this.thump(90,.6,.7,.7)
        break
      case 'slam':
        this.thump(80,.5,1)
        this.hiss({from:2600,to:300,seconds:.5,level:.5,width:.4})
        for (let i=0;i<6;i++) this.tone({from:500+i*211%700,to:300,seconds:.07,level:.2,type:'square',delay:.05+i*.045})
        break
      case 'phase':
        this.tone({from:98,to:147,seconds:.6,level:.22,type:'sawtooth'})
        this.tone({from:99.5,to:150,seconds:.6,level:.22,type:'sawtooth'})
        this.thump(70,.6,.7)
        break
      case 'complaint':
        for (const [i,note] of [311,294,277,233].entries()) this.tone({from:note,to:note*.96,seconds:i===3 ? .5 : .17,level:.28,type:'sawtooth',delay:i*.17})
        break
      case 'enter': if (event.enemy.kind!=='boss') this.tone({from:260,to:520,seconds:.09,level:.09,type:'triangle'}); break
      case 'clear': this.chime([523,659,784,1047],.045,.22); this.thump(130,.16,.5); break
      case 'travel': if (!event.onward) this.hiss({from:300,to:2600,seconds:.6,level:.4,width:.8}); break
      case 'review':
        for (let i=0;i<8;i++) this.tick(1500+i*37,i*.07)
        this.thump(100,.3,.7,.72)
        break
      case 'won': this.chime([523,659,784,1047,1319,1568],.11,.3); break
      case 'lost': for (const [i,note] of [392,370,349,262].entries()) this.tone({from:note,to:note*.97,seconds:i===3 ? .8 : .26,level:.3,type:'sawtooth',delay:i*.26}); break
    }
  }

  private flick(document: number): void {
    const vary = .94+Math.random()*.12
    this.hiss({from:1500*vary,to:5600*vary,seconds:.055,level:.55,width:1.1})
    this.tone({from:(document===2 ? 210 : 300)*vary,to:70,seconds:document===2 ? .16 : .09,level:document===2 ? 1 : .75})
  }

  private smack(head: boolean,big: boolean): void {
    this.hiss({from:2800,to:700,seconds:.07,level:.8,width:.7})
    this.thump(big ? 130 : 210,big ? .2 : .1,big ? 1 : .7)
    if (head) this.chime([1319,1976],.03,.24)
  }

  private knockout(zone: string,document: number,boss: boolean): void {
    this.smack(zone==='head',document===2 || boss)
    this.tone({from:520,to:110,seconds:.32,level:.22,type:'square',delay:.02})
    // Loose sheets settling.
    for (let i=0;i<6;i++) this.hiss({from:2400+i*300,to:1500,seconds:.05,level:.2-.025*i,delay:.12+i*.055+Math.random()*.02})
    this.thump(95,.16,.5,.5)
    if (zone==='paper') this.hiss({from:5200,to:1800,seconds:.16,level:.6,width:2})
    if (document===2) this.hiss({from:1500,to:160,seconds:.34,level:.4,width:.4})
    if (boss) {
      this.thump(60,.9,1)
      this.chime([392,494,587,784,988,1175],.07,.3,.25)
    }
  }

  private tick(pitch: number,delay = 0): void {
    this.tone({from:pitch,to:pitch*.7,seconds:.022,level:.35,type:'square',delay})
  }

  private thump(pitch: number,seconds: number,level: number,delay = 0): void {
    this.tone({from:pitch,to:pitch*.38,seconds,level,delay})
  }

  private chime(notes: readonly number[],gap: number,level: number,delay = 0): void {
    for (const [i,note] of notes.entries()) {
      this.tone({from:note,seconds:.32,level,type:'triangle',delay:delay+i*gap})
      this.tone({from:note*2.01,seconds:.18,level:level*.35,delay:delay+i*gap})
    }
  }

  private tone({from,to = from,seconds,level,type = 'sine',delay = 0}: Tone): void {
    const context = this.context!
    const start = context.currentTime+delay
    const source = context.createOscillator()
    source.type = type
    source.frequency.setValueAtTime(from,start)
    if (to!==from) source.frequency.exponentialRampToValueAtTime(Math.max(20,to),start+seconds)
    this.voice(source,start,seconds,level)
  }

  private hiss({from,to,seconds,level,width = .9,delay = 0,type = 'bandpass'}: Hiss): void {
    const context = this.context!
    const start = context.currentTime+delay
    const source = context.createBufferSource()
    source.buffer = this.noise!
    source.loop = true
    const filter = context.createBiquadFilter()
    filter.type = type
    filter.Q.value = width
    filter.frequency.setValueAtTime(from,start)
    filter.frequency.exponentialRampToValueAtTime(to,start+seconds)
    source.connect(filter)
    this.voice(source,start,seconds,level*hissGain,filter,Math.random()*.8)
  }

  private voice(source: AudioScheduledSourceNode,start: number,seconds: number,level: number,tail: AudioNode = source,offset = 0): void {
    const context = this.context!
    const gain = context.createGain()
    gain.gain.setValueAtTime(.0001,start)
    gain.gain.exponentialRampToValueAtTime(level,start+.004)
    gain.gain.exponentialRampToValueAtTime(.0008,start+seconds)
    const side = context.createStereoPanner()
    side.pan.value = this.pan
    tail.connect(gain).connect(side)
    side.connect(this.effects!)
    side.connect(this.echo!)
    if (source instanceof AudioBufferSourceNode) source.start(start,offset)
    else source.start(start)
    source.stop(start+seconds+.02)
  }
}

async function load(context: AudioContext,file: string): Promise<AudioBuffer> {
  const response = await fetch(`${import.meta.env.BASE_URL}${file}`)
  if (!response.ok) throw new Error(`Soundtrack returned ${response.status}`)
  return context.decodeAudioData(await response.arrayBuffer())
}
