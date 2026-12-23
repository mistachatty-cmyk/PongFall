// Bridge to the Lok App Kit (loaded by index.html). Everything here is safe when it is absent.
import type { CueId } from '../audio/cues'
import type { ActionId, KeyMap } from './controls'

interface Frame { connected: boolean; lx: number; ly: number; down: ReadonlySet<string> }
interface Kit { haptic(cue: string): void; announce(text: string): void; pad(i: number): Frame; claimPad(): () => void }
export const lokKit = () => (window as unknown as { LokKit?: Kit }).LokKit

const FEEL: Partial<Record<CueId, string>> = { paddle: 'hit', wall: 'tick', crack: 'bump', break: 'explode', score: 'bank', squish: 'kill', slice: 'crit', tear: 'pickup', thrust: 'dash', power: 'levelUp', triple: 'crown', bump: 'bump', boost: 'dash' }
export const feel = (cue: CueId) => { const f = FEEL[cue]; if (f) lokKit()?.haptic(f) }

const held: Record<string, boolean>[] = [{}, {}]
let release: (() => void) | null = null
/** Controllers press the player's own bound keys, so every rule the keyboard follows applies to them too. */
export function padInput(playing: boolean, keys: KeyMap, down: (e: KeyboardEvent) => void, up: (e: KeyboardEvent) => void) {
  const kit = lokKit()
  if (!kit) return
  if (playing && !release) release = kit.claimPad()
  if (!playing && release) { release(); release = null }
  const send = (fn: (e: KeyboardEvent) => void, key: string) => fn({ key, repeat: false, preventDefault() {} } as KeyboardEvent)
  for (const i of [0, 1]) {
    const f = kit.pad(i)
    const n = i + 1
    const want: Record<string, boolean> = {
      Up: f.down.has('up') || f.ly < -0.4, Down: f.down.has('down') || f.ly > 0.4,
      TiltL: f.down.has('lb') || f.down.has('left'), TiltR: f.down.has('rb') || f.down.has('right'),
      Thrust: f.down.has('a') || f.down.has('rt'), Power: f.down.has('x'), Pause: f.down.has('menu'),
    }
    for (const [name, on] of Object.entries(want)) {
      if (on === !!held[i]![name] || (on && !playing && name !== 'Pause')) continue
      held[i]![name] = on
      send(on ? down : up, name === 'Pause' ? 'p' : keys[`p${n}${name}` as ActionId])
    }
  }
}
